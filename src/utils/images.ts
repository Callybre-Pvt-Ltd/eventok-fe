import { localPhotoSet, MAIN_PHOTO_SIZES } from '../../shared/photos.js';

/** Vendor photos are resized on request by Vercel; `images` in vercel.json lists the same. */
const REMOTE_PHOTO =
  /^https:\/\/\w+\.supabase\.co\/storage\/v1\/object\/public\//;
const REMOTE_WIDTHS = [256, 480, 828, 1200];
const REMOTE_QUALITY = 75;
const OPTIMIZER_PATH = '/_vercel/image';

/** How wide a photo is shown, so the browser can pick the smallest file that is sharp. */
const SIZES = {
  thumb: '96px',
  card: '(min-width: 992px) 320px, (min-width: 576px) 45vw, 75vw',
  half: '(min-width: 992px) 480px, 100vw',
  main: MAIN_PHOTO_SIZES,
} as const;

export type PhotoSize = keyof typeof SIZES;

export interface PhotoProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  decoding: 'async';
}

const optimized = (src: string, width: number) =>
  `${OPTIMIZER_PATH}?url=${encodeURIComponent(
    src,
  )}&w=${width}&q=${REMOTE_QUALITY}`;

/** Attributes for an `<img>` showing `src` at `size`; unknown addresses are left alone. */
export function photoProps(src: string, size: PhotoSize): PhotoProps {
  const local = localPhotoSet(src);
  if (local) {
    return { src, srcSet: local, sizes: SIZES[size], decoding: 'async' };
  }
  if (__IMAGE_OPTIMIZER__ && REMOTE_PHOTO.test(src)) {
    return {
      src,
      srcSet: REMOTE_WIDTHS.map(
        width => `${optimized(src, width)} ${width}w`,
      ).join(', '),
      sizes: SIZES[size],
      decoding: 'async',
    };
  }
  return { src, decoding: 'async' };
}

/** Shows the original photo when its resized copy cannot be made, on every page at once. */
export function recoverFailedPhotos() {
  document.addEventListener(
    'error',
    event => {
      const image = event.target;
      if (image instanceof HTMLImageElement && image.srcset) {
        image.removeAttribute('srcset');
        image.removeAttribute('sizes');
      }
    },
    true,
  );
}
