import { Initials, Thumb } from './styled';

interface ItemThumbProps {
  imageUrl: string | null;
  title: string;
}

export function ItemThumb({ imageUrl, title }: ItemThumbProps) {
  return imageUrl ? (
    <Thumb src={imageUrl} alt="" loading="lazy" />
  ) : (
    <Initials aria-hidden="true">{title.slice(0, 2).toUpperCase()}</Initials>
  );
}
