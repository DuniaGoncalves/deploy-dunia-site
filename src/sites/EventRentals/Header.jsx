import React from 'react';
import styled from 'styled-components';

const Bar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 80;
  display: flex;
  justify-content: center;
  background: transparent;
  padding: 1rem 1.25rem;
`;

const Inner = styled.div`
  width: 100%;
  max-width: 1200px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  background: rgba(255,255,255,0.4);
  padding: 0.5rem 1rem;
  border-radius: 10px;
  backdrop-filter: blur(6px);
  box-shadow: 0 6px 30px rgba(0,0,0,0.06);
`;

const Brand = styled.a`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.05rem;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.charcoal};
`;

const Nav = styled.nav`
  display:flex;
  gap: 12px;
  a {
    font-size: 0.95rem;
    padding: 0.5rem 0.6rem;
    border-radius: 6px;
    transition: background .18s;
  }
  a:hover { background: ${({ theme }) => theme.colors.softGray}; }
`;

export default function Header() {
  return (
    <Bar>
      <Inner>
        <Brand href="#hero">Shine & Gather</Brand>
        <Nav>
          <a href="#services">Services</a>
          <a href="#gallery">Portfolio</a>
          <a href="#package">Package</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </Nav>
      </Inner>
    </Bar>
  );
}
