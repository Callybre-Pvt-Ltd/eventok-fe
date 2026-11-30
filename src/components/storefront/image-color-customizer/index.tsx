import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Input, Modal, Slider, Switch, message } from 'antd';
import {
  Crosshair,
  Download,
  Palette,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { marketplaceService } from '@/services/marketplaceService';
import type {
  ColorSelection,
  ImageCustomizationSelection,
  ServiceImageMedia,
} from '@/types/catalog';
import { applySelectiveRecolor, type TargetPoint } from './colorEngine';
import {
  COLOR_COMBO_PRESETS,
  encodeCustomizationShareParam,
  findColorName,
  STUDIO_DISCLAIMER,
  SWATCH_OPTIONS,
} from './helper';
import {
  CanvasStage,
  ChipRow,
  ColorDot,
  ComboCard,
  ComboGrid,
  ComboTitle,
  ControlColumn,
  DisclaimerBanner,
  ModePill,
  ObjectChip,
  OriginalOverlay,
  PinMarker,
  SectionBox,
  SectionLabel,
  SplitDivider,
  StageBadges,
  StageCard,
  StageToolbar,
  StudioGrid,
  SwatchButton,
  SwatchPair,
  SwatchPalette,
  ToolbarGroup,
} from './styled';

interface ImageColorCustomizerProps {
  open: boolean;
  onClose: () => void;
  serviceId: string;
  serviceTitle: string;
  image: ServiceImageMedia;
  initialSelection?: ImageCustomizationSelection;
  onApply: (selection?: ImageCustomizationSelection) => void;
}

const DEFAULT_OBJECTS = [
  'Balloons',
  'Drapes & Fabric',
  'Backdrop Panel',
  'Floral Accents',
  'Lighting & Neon',
];

export function ImageColorCustomizer({
  open,
  onClose,
  serviceId,
  serviceTitle,
  image,
  initialSelection,
  onApply,
}: ImageColorCustomizerProps) {
  const objectOptions = useMemo(
    () =>
      image.customizableElements.length
        ? image.customizableElements
        : DEFAULT_OBJECTS,
    [image.customizableElements],
  );

  const [selectedObject, setSelectedObject] = useState<string>(
    initialSelection?.selections[0]?.objectName ?? objectOptions[0],
  );
  const [customObjectInput, setCustomObjectInput] = useState('');
  const [primaryColor, setPrimaryColor] = useState<string>(
    initialSelection?.selections[0]?.colors[0] ??
      COLOR_COMBO_PRESETS[0].colors[0],
  );
  const [secondaryColor, setSecondaryColor] = useState<string>(
    initialSelection?.selections[0]?.colors[1] ??
      COLOR_COMBO_PRESETS[0].colors[1],
  );
  const [combinationName, setCombinationName] = useState<string>(
    initialSelection?.combinationName ?? COLOR_COMBO_PRESETS[0].name,
  );
  const [isReset, setIsReset] = useState(false);
  const [pinMode, setPinMode] = useState(false);
  const [points, setPoints] = useState<TargetPoint[]>([]);
  const [tolerance, setTolerance] = useState(48);
  const [preserveFoliage, setPreserveFoliage] = useState(true);
  const [compareMode, setCompareMode] = useState(false);
  const [splitPercent, setSplitPercent] = useState(50);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiPreviewUrl, setAiPreviewUrl] = useState<string | null>(
    initialSelection?.aiPowered ? initialSelection.previewUrl : null,
  );
  const [corsBlocked, setCorsBlocked] = useState(false);
  const [hasPixelData, setHasPixelData] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceImageDataRef = useRef<ImageData | null>(null);

  const activeSelections: ColorSelection[] = useMemo(
    () => [
      {
        objectName: customObjectInput.trim() || selectedObject,
        colors: [primaryColor, secondaryColor].filter(Boolean),
        colorNames: [
          findColorName(primaryColor),
          findColorName(secondaryColor),
        ],
      },
    ],
    [customObjectInput, primaryColor, secondaryColor, selectedObject],
  );

  // Load source image into offscreen ImageData when modal opens or image changes
  useEffect(() => {
    if (!open || !image.imageUrl) return;
    let cancelled = false;
    setCorsBlocked(false);
    setHasPixelData(false);
    sourceImageDataRef.current = null;

    const loadIntoCanvas = (useCors: boolean) => {
      const imgEl = new window.Image();
      if (useCors && !image.imageUrl.startsWith('data:')) {
        imgEl.crossOrigin = 'anonymous';
      }
      imgEl.onload = () => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const maxDim = 760;
        const scale = Math.min(1, maxDim / Math.max(imgEl.width, imgEl.height));
        const w = Math.max(1, Math.round(imgEl.width * scale));
        const h = Math.max(1, Math.round(imgEl.height * scale));
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(imgEl, 0, 0, w, h);
        try {
          sourceImageDataRef.current = ctx.getImageData(0, 0, w, h);
          setHasPixelData(true);
        } catch {
          setCorsBlocked(true);
        }
      };
      imgEl.onerror = () => {
        if (cancelled) return;
        if (useCors) {
          loadIntoCanvas(false);
        } else {
          setCorsBlocked(true);
        }
      };
      imgEl.src = image.imageUrl;
    };

    loadIntoCanvas(true);
    return () => {
      cancelled = true;
    };
  }, [open, image.imageUrl]);

  // Re-render selective recolor whenever palette, target pins, or reset toggles
  useEffect(() => {
    if (!open || !hasPixelData) return;
    const canvas = canvasRef.current;
    const src = sourceImageDataRef.current;
    if (!canvas || !src) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (isReset) {
      ctx.putImageData(src, 0, 0);
      return;
    }

    applySelectiveRecolor(src, ctx, {
      selections: activeSelections,
      points,
      tolerance,
      preserveFoliage,
    });
  }, [
    open,
    hasPixelData,
    isReset,
    activeSelections,
    points,
    tolerance,
    preserveFoliage,
  ]);

  const handleSelectCombo = (preset: (typeof COLOR_COMBO_PRESETS)[number]) => {
    setIsReset(false);
    setAiPreviewUrl(null);
    setCombinationName(preset.name);
    setPrimaryColor(preset.colors[0]);
    setSecondaryColor(preset.colors[1] ?? preset.colors[0]);
  };

  const handleCustomColorChange = (
    slot: 'primary' | 'secondary',
    hex: string,
  ) => {
    setIsReset(false);
    setAiPreviewUrl(null);
    const nextPrimary = slot === 'primary' ? hex : primaryColor;
    const nextSecondary = slot === 'secondary' ? hex : secondaryColor;
    if (slot === 'primary') setPrimaryColor(hex);
    else setSecondaryColor(hex);
    setCombinationName(
      `${findColorName(nextPrimary)} & ${findColorName(nextSecondary)}`,
    );
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pinMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setIsReset(false);
    setAiPreviewUrl(null);
    setPoints(prev => [...prev.slice(-4), { x, y, radius: 0.24 }]);
  };

  const handleReset = () => {
    setIsReset(true);
    setPoints([]);
    setAiPreviewUrl(null);
    setCompareMode(false);
    message.info('Restored original decoration photo');
  };

  const exportCurrentPreviewDataUrl = (): string => {
    if (aiPreviewUrl) return aiPreviewUrl;
    if (hasPixelData && !isReset && canvasRef.current) {
      try {
        return canvasRef.current.toDataURL('image/png');
      } catch {
        return image.imageUrl;
      }
    }
    return image.imageUrl;
  };

  const handleAiRender = async () => {
    if (image.id.startsWith('local-')) {
      message.info('Instant studio preview is active for this image.');
      return;
    }
    setAiLoading(true);
    setIsReset(false);
    const res = await marketplaceService.recolorServiceImage(
      serviceId,
      image.id,
      {
        selections: activeSelections.map(sel => ({
          object_name: sel.objectName,
          colors: sel.colors,
          color_names: sel.colorNames,
        })),
        combination_name: combinationName,
      },
    );
    setAiLoading(false);

    if (res.error || !res.data) {
      message.warning(
        res.error ?? 'AI studio busy — showing real-time canvas preview.',
      );
      return;
    }

    if (
      res.data.ai_powered &&
      (res.data.preview_url || res.data.image_base64)
    ) {
      const nextUrl = res.data.preview_url ?? res.data.image_base64 ?? null;
      setAiPreviewUrl(nextUrl);
      message.success('Generated AI object-selective colour preview');
    } else {
      message.info(
        'Live studio preview is shown below (AI engine runs when cloud key is configured).',
      );
    }
  };

  const handleDownload = () => {
    const href = exportCurrentPreviewDataUrl();
    const link = document.createElement('a');
    link.href = href;
    link.download = `${serviceTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}-${combinationName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}.png`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    link.remove();
    message.success('Saved colour preview');
  };

  const handleShare = async () => {
    const token = encodeCustomizationShareParam({
      imageId: image.id,
      originalUrl: image.imageUrl,
      combinationName,
      selections: activeSelections,
      aiPowered: Boolean(aiPreviewUrl),
    });
    const url = new URL(window.location.href);
    if (token) url.searchParams.set('customColors', token);
    const shareUrl = url.toString();
    try {
      await navigator.clipboard.writeText(shareUrl);
      message.success('Copied shareable preview link');
    } catch {
      message.info('Preview link ready in browser address bar');
    }
  };

  const handleApplyToBooking = () => {
    if (isReset) {
      onApply(undefined);
      message.info('Using original service photo for booking');
      onClose();
      return;
    }
    const previewUrl = exportCurrentPreviewDataUrl();
    onApply({
      imageId: image.id,
      originalUrl: image.imageUrl,
      previewUrl,
      combinationName,
      selections: activeSelections,
      aiPowered: Boolean(aiPreviewUrl),
      disclaimer: STUDIO_DISCLAIMER,
    });
    message.success('Colour preference attached to your booking');
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={1020}
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Palette size={18} color="#e91e8c" />
          <span>Customise Decoration Colours — {serviceTitle}</span>
        </div>
      }
      destroyOnHidden
    >
      <StudioGrid>
        <StageCard>
          <CanvasStage $pinning={pinMode} onClick={handleStageClick}>
            {aiPreviewUrl && !isReset ? (
              <img
                src={aiPreviewUrl}
                alt={`${serviceTitle} AI colour preview`}
              />
            ) : corsBlocked || !hasPixelData ? (
              <>
                <img src={image.imageUrl} alt={serviceTitle} />
                {!isReset ? (
                  <div
                    aria-hidden
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(135deg, ${primaryColor}55, ${secondaryColor}44)`,
                      mixBlendMode: 'color',
                      pointerEvents: 'none',
                    }}
                  />
                ) : null}
              </>
            ) : (
              <canvas ref={canvasRef} />
            )}

            {compareMode && !isReset ? (
              <>
                <OriginalOverlay $splitPercent={splitPercent}>
                  <img src={image.imageUrl} alt="Original" />
                </OriginalOverlay>
                <SplitDivider $splitPercent={splitPercent} />
              </>
            ) : null}

            {points.map((pt, idx) => (
              <PinMarker
                key={`${pt.x}-${pt.y}-${idx}`}
                style={{ left: `${pt.x * 100}%`, top: `${pt.y * 100}%` }}
              />
            ))}

            <StageBadges>
              <ModePill $ai={Boolean(aiPreviewUrl)}>
                <Sparkles size={11} />
                {isReset
                  ? 'Original Photo'
                  : aiPreviewUrl
                  ? 'AI Object Render'
                  : `Live Preview: ${combinationName}`}
              </ModePill>
            </StageBadges>
          </CanvasStage>

          {compareMode && !isReset ? (
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              <SectionLabel>Compare</SectionLabel>
              <div style={{ flex: 1 }}>
                <Slider
                  min={5}
                  max={95}
                  value={splitPercent}
                  onChange={setSplitPercent}
                />
              </div>
            </div>
          ) : null}

          <StageToolbar>
            <ToolbarGroup>
              <Button
                size="small"
                type={pinMode ? 'primary' : 'default'}
                icon={<Crosshair size={13} />}
                onClick={() => setPinMode(p => !p)}
              >
                {pinMode ? 'Click object on photo…' : 'Target object'}
              </Button>
              {points.length > 0 && (
                <Button size="small" onClick={() => setPoints([])}>
                  Clear pins ({points.length})
                </Button>
              )}
              <Button
                size="small"
                icon={<SlidersHorizontal size={13} />}
                onClick={() => setCompareMode(c => !c)}
                disabled={isReset}
              >
                {compareMode ? 'Hide compare' : 'Before / After'}
              </Button>
            </ToolbarGroup>

            <ToolbarGroup>
              <Button
                size="small"
                icon={<RotateCcw size={13} />}
                onClick={handleReset}
              >
                Reset
              </Button>
              <Button
                size="small"
                icon={<Download size={13} />}
                onClick={handleDownload}
              >
                Save
              </Button>
              <Button
                size="small"
                icon={<Share2 size={13} />}
                onClick={handleShare}
              >
                Share
              </Button>
            </ToolbarGroup>
          </StageToolbar>

          <DisclaimerBanner>{STUDIO_DISCLAIMER}</DisclaimerBanner>
        </StageCard>

        <ControlColumn>
          <SectionBox>
            <SectionLabel>1. Which decoration object to recolour?</SectionLabel>
            <ChipRow>
              {objectOptions.map(obj => (
                <ObjectChip
                  key={obj}
                  type="button"
                  $active={!customObjectInput && selectedObject === obj}
                  onClick={() => {
                    setCustomObjectInput('');
                    setSelectedObject(obj);
                  }}
                >
                  {obj}
                </ObjectChip>
              ))}
            </ChipRow>
            <Input
              size="small"
              value={customObjectInput}
              onChange={e => setCustomObjectInput(e.target.value)}
              placeholder="Or specify custom item (e.g. Arch balloons, Table cloth)"
            />
          </SectionBox>

          <SectionBox>
            <SectionLabel>2. Popular Event Colour Combinations</SectionLabel>
            <ComboGrid>
              {COLOR_COMBO_PRESETS.map(preset => (
                <ComboCard
                  key={preset.id}
                  type="button"
                  $active={!isReset && combinationName === preset.name}
                  onClick={() => handleSelectCombo(preset)}
                >
                  <SwatchPair>
                    {preset.colors.map(hex => (
                      <ColorDot key={hex} $color={hex} $size={14} />
                    ))}
                  </SwatchPair>
                  <ComboTitle>{preset.name}</ComboTitle>
                </ComboCard>
              ))}
            </ComboGrid>
          </SectionBox>

          <SectionBox>
            <SectionLabel>3. Custom Primary & Accent Shades</SectionLabel>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                <input
                  type="color"
                  value={primaryColor}
                  onChange={e =>
                    handleCustomColorChange('primary', e.target.value)
                  }
                />
                Primary
              </label>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                <input
                  type="color"
                  value={secondaryColor}
                  onChange={e =>
                    handleCustomColorChange('secondary', e.target.value)
                  }
                />
                Accent
              </label>
            </div>
            <SwatchPalette>
              {SWATCH_OPTIONS.map(swatch => (
                <SwatchButton
                  key={swatch.hex}
                  type="button"
                  title={swatch.name}
                  $color={swatch.hex}
                  $active={
                    !isReset &&
                    primaryColor.toUpperCase() === swatch.hex.toUpperCase()
                  }
                  onClick={() => handleCustomColorChange('primary', swatch.hex)}
                />
              ))}
            </SwatchPalette>
          </SectionBox>

          <SectionBox>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <SectionLabel>Keep flowers & greenery untouched</SectionLabel>
              <Switch
                size="small"
                checked={preserveFoliage}
                onChange={setPreserveFoliage}
              />
            </div>
            {points.length > 0 && (
              <div>
                <SectionLabel>Selection sensitivity</SectionLabel>
                <Slider
                  min={15}
                  max={85}
                  value={tolerance}
                  onChange={setTolerance}
                />
              </div>
            )}
          </SectionBox>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Button
              icon={<Sparkles size={14} />}
              loading={aiLoading}
              onClick={handleAiRender}
              style={{ flex: '1 1 11rem' }}
            >
              AI Studio Render
            </Button>
            <Button
              type="primary"
              onClick={handleApplyToBooking}
              style={{ flex: '1.2 1 12rem' }}
            >
              Use These Colours in Booking
            </Button>
          </div>
        </ControlColumn>
      </StudioGrid>
    </Modal>
  );
}
