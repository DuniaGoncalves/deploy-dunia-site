import React from 'react';
import styled from 'styled-components';
import './theme.js';

/* Unsplash images */
const HERO_IMG = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=7b0c1c0b6d0bb7f4f6b1d0b1aa8f7d30';

const Section = styled.section`
  display:flex;
  align-items:stretch;
  gap: 0;
  max-width: 1200px;
  margin: 3rem auto;
  width: calc(100% - 2rem);
  height: 72vh;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 12px 40px ${({ theme }) => theme.colors.shadow};
  background: ${({ theme }) => theme.colors.surface};
  
  @media (max-width: 900px) {
    flex-direction: column;
    height: auto;
  }
`;

const Left = styled.div`
  flex: 1;
  padding: 3.2rem;
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap: 1rem;
`;

const Right = styled.div`
  flex: 1;
  background-image: url(${HERO_IMG});
  background-position: center;
  background-size: cover;
  min-width: 320px;
`;

const Title = styled.h1`
  font-family: 'Montserrat', sans-serif;
  font-size: 2.4rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.muteText};
  margin-top: 0.4rem;
  font-size: 1.05rem;
  line-height: 1.45;
`;

const CTA = styled.a`
  display:inline-block;
  margin-top: 1.4rem;
  padding: 0.85rem 1.2rem;
  border-radius: 10px;
  background: linear-gradient(90deg, ${({ theme }) => theme.colors.accent}, ${({ theme }) => theme.colors.darkAccent});
  color: white;
  font-weight: 600;
  box-shadow: 0 8px 30px rgba(0,0,0,0.12);
`;

export default function Hero(){
  return (
    <Section id="hero">
      <Left>
        <Title>Caffeine & Co.</Title>
        <Lead>Modern cafe + seasonal menu. Handcrafted espresso, carefully roasted beans, and a calm space to work or linger.</Lead>
        <div>
          <CTA href="#menu">See menu</CTA>
        </div>
      </Left>
      <Right aria-hidden />
    </Section>
  );
}
