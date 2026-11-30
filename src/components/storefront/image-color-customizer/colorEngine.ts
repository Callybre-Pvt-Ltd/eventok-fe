import type { ColorSelection } from '@/types/catalog';

export interface TargetPoint {
  /** Normalised x in [0, 1] relative to image width. */
  x: number;
  /** Normalised y in [0, 1] relative to image height. */
  y: number;
  /** Normalised radius in [0.08, 0.55]. */
  radius: number;
}

export interface RecolorRenderOptions {
  selections: ColorSelection[];
  points: TargetPoint[];
  tolerance: number;
  preserveFoliage: boolean;
}

interface Rgb {
  r: number;
  g: number;
  b: number;
}

export const hexToRgb = (hex: string): Rgb => {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map(ch => ch + ch)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 212, g: 175, b: 55 };
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
};

const rgbToHsl = (r: number, g: number, b: number) => {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d > 0.0001) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return { h, s, l };
};

const colorDistance = (a: Rgb, b: Rgb) =>
  Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);

const sampleBorderColors = (
  data: Uint8ClampedArray,
  width: number,
  height: number,
): Rgb[] => {
  const coords: [number, number][] = [
    [2, 2],
    [Math.max(2, width - 3), 2],
    [2, Math.max(2, height - 3)],
    [Math.max(2, width - 3), Math.max(2, height - 3)],
    [Math.floor(width / 2), 2],
  ];
  return coords.map(([x, y]) => {
    const idx = (y * width + x) * 4;
    return { r: data[idx], g: data[idx + 1], b: data[idx + 2] };
  });
};

const isNaturalFoliageOrSkin = (r: number, g: number, b: number) => {
  const { h, s, l } = rgbToHsl(r, g, b);
  // Natural green leaves/stems: keep flower stems and greenery untouched
  if (s > 0.18 && h >= 72 && h <= 165 && l > 0.12 && l < 0.78) {
    return true;
  }
  // Natural human skin range when low-saturation warm midtones appear
  if (
    s >= 0.14 &&
    s <= 0.45 &&
    h >= 12 &&
    h <= 34 &&
    l >= 0.32 &&
    l <= 0.78 &&
    r > g &&
    g > b
  ) {
    return true;
  }
  return false;
};

/**
 * Remaps pixel luminance + specular highlights into a target decoration colour.
 * Lifting dark matte pixels (like black balloons) while keeping glossy highlights
 * ensures black-and-white decor recolours convincingly into metallic shades such
 * as Golden & White.
 */
const recolorPixel = (src: Rgb, target: Rgb, blend: number): Rgb => {
  const luma = (0.299 * src.r + 0.587 * src.g + 0.114 * src.b) / 255;
  const targetLuma =
    (0.299 * target.r + 0.587 * target.g + 0.114 * target.b) / 255;

  let toneR: number;
  let toneG: number;
  let toneB: number;

  if (targetLuma > 0.85) {
    // Light / pearl-white / ivory target
    const lift = 0.62 + luma * 0.38;
    toneR = target.r * lift + 255 * Math.max(0, luma - 0.78) * 0.65;
    toneG = target.g * lift + 255 * Math.max(0, luma - 0.78) * 0.65;
    toneB = target.b * lift + 255 * Math.max(0, luma - 0.78) * 0.65;
  } else if (targetLuma < 0.18) {
    // Rich jet / charcoal target
    const depth = 0.25 + luma * 0.75;
    toneR = target.r * depth + luma * 38;
    toneG = target.g * depth + luma * 38;
    toneB = target.b * depth + luma * 38;
  } else {
    // Vibrant or metallic colour target (e.g., Gold, Rose Gold, Royal Blue)
    const shade = 0.32 + luma * 0.88;
    const specular = luma > 0.76 ? (luma - 0.76) * 260 : 0;
    toneR = target.r * shade + specular;
    toneG = target.g * shade + specular;
    toneB = target.b * shade + specular;
  }

  return {
    r: Math.max(
      0,
      Math.min(255, Math.round(src.r * (1 - blend) + toneR * blend)),
    ),
    g: Math.max(
      0,
      Math.min(255, Math.round(src.g * (1 - blend) + toneG * blend)),
    ),
    b: Math.max(
      0,
      Math.min(255, Math.round(src.b * (1 - blend) + toneB * blend)),
    ),
  };
};

/**
 * Applies real-time object-selective colour replacement onto a target 2D canvas.
 * Preserves corner background surfaces, foliage/skin tones, and lighting depth
 * while transforming the selected decor tones.
 */
export function applySelectiveRecolor(
  source: ImageData,
  output: CanvasRenderingContext2D,
  options: RecolorRenderOptions,
): void {
  const { width, height, data } = source;
  const out = new Uint8ClampedArray(data);
  const flatColors = options.selections
    .flatMap(sel => sel.colors)
    .filter(Boolean);
  if (!flatColors.length) {
    output.putImageData(new ImageData(out, width, height), 0, 0);
    return;
  }

  const primaryRgb = hexToRgb(flatColors[0]);
  const secondaryRgb =
    flatColors.length > 1 ? hexToRgb(flatColors[1]) : primaryRgb;
  const tertiaryRgb =
    flatColors.length > 2 ? hexToRgb(flatColors[2]) : secondaryRgb;

  const borderSamples = sampleBorderColors(data, width, height);
  const sampledPoints = options.points.map(pt => {
    const px = Math.min(width - 1, Math.max(0, Math.round(pt.x * width)));
    const py = Math.min(height - 1, Math.max(0, Math.round(pt.y * height)));
    const idx = (py * width + px) * 4;
    return {
      x: px,
      y: py,
      radiusPx: pt.radius * Math.max(width, height),
      color: { r: data[idx], g: data[idx + 1], b: data[idx + 2] },
    };
  });

  const hasExplicitPoints = sampledPoints.length > 0;
  const colorThreshold = 32 + options.tolerance * 1.15;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const alpha = data[idx + 3];
      if (alpha === 0) continue;

      const pixel: Rgb = {
        r: data[idx],
        g: data[idx + 1],
        b: data[idx + 2],
      };

      if (
        options.preserveFoliage &&
        isNaturalFoliageOrSkin(pixel.r, pixel.g, pixel.b)
      ) {
        continue;
      }

      let maskStrength = 0;

      if (hasExplicitPoints) {
        for (const pt of sampledPoints) {
          const spatialDist = Math.hypot(x - pt.x, y - pt.y);
          if (spatialDist <= pt.radiusPx) {
            const cDist = colorDistance(pixel, pt.color);
            if (cDist <= colorThreshold) {
              const spatialWeight = 1 - (spatialDist / pt.radiusPx) * 0.45;
              const colorWeight = 1 - cDist / (colorThreshold * 1.15);
              maskStrength = Math.max(
                maskStrength,
                Math.min(1, spatialWeight * colorWeight * 1.35),
              );
            }
          }
        }
      } else {
        // Automatic foreground decor detection: protect outer wall background
        const nearEdge =
          x < width * 0.08 ||
          x > width * 0.92 ||
          y < height * 0.08 ||
          y > height * 0.92;
        const borderDist = Math.min(
          ...borderSamples.map(b => colorDistance(pixel, b)),
        );
        if (borderDist < 26 && nearEdge) {
          maskStrength = 0;
        } else if (borderDist < 18) {
          maskStrength = 0.08;
        } else {
          // Soft elliptical focus weight around the decoration frame
          const nx = (x / width - 0.5) * 1.8;
          const ny = (y / height - 0.5) * 1.8;
          const radial = Math.hypot(nx, ny);
          maskStrength = radial < 1.15 ? 0.9 : Math.max(0.25, 1.35 - radial);
        }
      }

      if (maskStrength <= 0.04) continue;

      const luma = (0.299 * pixel.r + 0.587 * pixel.g + 0.114 * pixel.b) / 255;
      let target = primaryRgb;
      if (flatColors.length >= 2) {
        if (flatColors.length >= 3 && luma > 0.72) {
          target = tertiaryRgb;
        } else if (luma > 0.46) {
          target = secondaryRgb;
        }
      }

      const mapped = recolorPixel(pixel, target, Math.min(0.92, maskStrength));
      out[idx] = mapped.r;
      out[idx + 1] = mapped.g;
      out[idx + 2] = mapped.b;
    }
  }

  output.putImageData(new ImageData(out, width, height), 0, 0);
}
