import { css } from 'styled-components';

/** One width for the top bar, every page and the footer, so their edges line up. */
export const pageWidth = css`
  width: 100%;
  max-width: 112rem;
  margin-inline: auto;
  padding-inline: clamp(0.75rem, 1.75vw, 1.5rem);
`;
