import { ArrowRight } from 'lucide-react';
import { Tile } from './styled';

interface LinkTileProps {
  to: string;
  title: string;
  text: string;
}

/** Ends a row of cards, taking whatever room the cards leave. */
export function LinkTile({ to, title, text }: LinkTileProps) {
  return (
    <Tile to={to}>
      <strong>
        {title}
        <ArrowRight size={16} aria-hidden="true" />
      </strong>
      <span>{text}</span>
    </Tile>
  );
}
