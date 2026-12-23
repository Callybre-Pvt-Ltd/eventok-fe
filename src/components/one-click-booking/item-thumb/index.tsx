import { photoProps } from '@/utils/images';
import { Initials, Thumb } from './styled';

interface ItemThumbProps {
  imageUrl: string | null;
  title: string;
}

export function ItemThumb({ imageUrl, title }: ItemThumbProps) {
  return imageUrl ? (
    <Thumb {...photoProps(imageUrl, 'thumb')} alt="" loading="lazy" />
  ) : (
    <Initials aria-hidden="true">{title.slice(0, 2).toUpperCase()}</Initials>
  );
}
