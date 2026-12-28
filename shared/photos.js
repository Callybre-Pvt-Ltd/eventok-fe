/** Smaller copies made for every photo in /images/events. */
const LOCAL_PHOTO = /^(\/images\/events\/[\w-]+)\.webp$/;
const COPY_WIDTHS = [400, 720];
const FULL_WIDTH = 960;

/** The main photo of a page: beside other content on a computer, full width on a phone. */
export const MAIN_PHOTO_SIZES = '(min-width: 992px) 65vw, 100vw';

/** Every size of one of our own photos, or null for a photo from anywhere else. */
export function localPhotoSet(src) {
  const name = LOCAL_PHOTO.exec(src)?.[1];
  if (!name) return null;
  return [
    ...COPY_WIDTHS.map(width => `${name}-${width}.webp ${width}w`),
    `${src} ${FULL_WIDTH}w`,
  ].join(', ');
}
