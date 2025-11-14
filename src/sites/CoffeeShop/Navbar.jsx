import React from 'react';
import styled from 'styled-components';
import './theme.js'

const Wrap = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(6px);
  background: ${({ theme }) =>
    theme.name === 'sand' ? 'rgba(231,223,207,0.6)' : 'rgba(25,22,20,0.55)'};
  border-bottom: 1px solid ${({ theme }) => theme.colors.shadow};
`;

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding: 0.75rem 1rem;
`;

const Brand = styled.a`
  font-family: 'Montserrat', sans-serif;
  letter-spacing: 0.6px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  display:flex;
  align-items:center;
  gap: 0.6rem;
`;

const NavLinks = styled.nav`
  display:flex;
  gap: 1rem;
  align-items:center;
  a {
    color: ${({ theme }) => theme.colors.text};
    padding: 0.5rem 0.6rem;
    border-radius: 6px;
    font-size: 0.95rem;
    transition: background .18s, color .18s;
  }
  a:hover { background: ${({ theme }) => theme.colors.surface}; }
`;

export default function Navbar() {
  return (
    <Wrap>
      <Container>
        <Brand href="#hero">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.08"/>
            <path d="M6 9h12M8 13h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          Caffeine & Co.
        </Brand>

        <NavLinks>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#hours">Hours</a>
          <a href="#contact">Contact</a>
        </NavLinks>
      </Container>
    </Wrap>
  );
}
