const MAX_EDGE_PIXELS = 2048;
const WEBP_QUALITY = 0.9;
const JPEG_QUALITY = 0.92;

/** The API's own limit for a stored file. */
export const UPLOAD_MAX_MB = 5;
/** Photos are shrunk in the browser first, so a full-size phone photo is fine. */
const PHOTO_SOURCE_MAX_MB = 25;

const isImage = (file: File) => file.type.startsWith('image/');

export const maxPickedMb = (file: File) =>
  isImage(file) ? PHOTO_SOURCE_MAX_MB : UPLOAD_MAX_MB;

export const isTooLarge = (file: File) =>
  file.size > maxPickedMb(file) * 1024 * 1024;

const toBlob = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, quality));

const encode = async (canvas: HTMLCanvasElement, sourceType: string) => {
  const webp = await toBlob(canvas, 'image/webp', WEBP_QUALITY);
  // Safari cannot write WebP and answers with a PNG; the API converts its JPEG afterwards.
  if (webp?.type === 'image/webp') return webp;
  return sourceType === 'image/png'
    ? webp
    : toBlob(canvas, 'image/jpeg', JPEG_QUALITY);
};

/**
 * Shrinks a photo before upload without a visible loss. Anything that is not a photo, cannot be
 * read, or would not get smaller is returned unchanged.
 */
export async function compressImage(file: File): Promise<File> {
  if (!isImage(file)) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      MAX_EDGE_PIXELS / Math.max(bitmap.width, bitmap.height),
    );
    if (file.type === 'image/webp' && scale === 1) return file;

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext('2d');
    if (!context) return file;
    context.imageSmoothingQuality = 'high';
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await encode(canvas, file.type);
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.[^.]+$/, '');
    return new File([blob], `${name}.${blob.type.replace('image/', '')}`, {
      type: blob.type,
    });
  } catch {
    return file;
  }
}
