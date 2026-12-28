import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const CategoryLink = styled(Link)`
  display: block;
  min-width: 10rem;
  padding: 0.125rem 0;
`;

export const AllLink = styled(CategoryLink)`
  && {
    font-weight: 600;
    color: var(--color-primary);
  }
`;
