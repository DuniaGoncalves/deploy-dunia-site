import React from 'react';
import styled from 'styled-components';

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 80;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  backdrop-filter: blur(6px);
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display:flex;
  align-items:center;
  justify-content:space-between;
`;

const Brand = styled.a`
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: 0.6px;
`;

const Nav = styled.nav`
  display:flex;
  gap: 12px;
  a {
    padding: 0.45rem 0.6rem;
    border-radius: 6px;
    color: ${({theme}) => theme.colors.muted};
    font-size: .95rem;
  }
  a:hover { color: ${({theme}) => theme.colors.text}; }
`;

export default function Header(){
  return (
    <Bar>
      <Inner>
        <Brand href="#hero">Creator Spotlight</Brand>
        <Nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </Nav>
      </Inner>
    </Bar>
  );
}
