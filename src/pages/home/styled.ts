import styled from 'styled-components';

export const PageWrap = styled.div`
  width: 100%;
  background: var(--color-bg);
  color: var(--color-text);
  overflow-x: clip;
  position: relative;
`;

export const HomeSuggestions = styled.div`
  padding-inline: clamp(1rem, 3vw, 2.5rem);

  & > section {
    max-width: 1400px;
    margin: 0 auto 2rem;
  }
`;
