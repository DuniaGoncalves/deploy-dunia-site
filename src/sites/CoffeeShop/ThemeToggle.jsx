import React from 'react';
import styled from 'styled-components';

const Button = styled.button`
  position: fixed;
  right: 1rem;
  bottom: 1.2rem;
  z-index: 60;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.shadow};
  padding: 0.5rem 0.6rem;
  border-radius: 999px;
  box-shadow: 0 6px 20px ${({ theme }) => theme.colors.shadow};
  cursor: pointer;
  font-size: 0.9rem;
`;

export default function ThemeToggle({ current, onToggle }) {
  return (
    <Button aria-label="Toggle theme" onClick={onToggle}>
      {current === 'light' ? 'Dark mode' : 'Light mode'}
    </Button>
  );
}
