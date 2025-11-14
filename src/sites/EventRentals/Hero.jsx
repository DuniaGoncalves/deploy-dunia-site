import React from 'react';
import styled from 'styled-components';

/* Unsplash editorial hero image - blush events */
const HERO = 'https://images.unsplash.com/photo-1559628233-6f3d9f6c7f8b?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3&s=4b5d2a7f3a9f4b6a4d1a7f7a8a5d9c2e';

const Section = styled.section`
  height: 90vh;
  display:flex;
  align-items:center;
  justify-content:center;
  background-image: linear-gradient(rgba(255,255,255,0.2), rgba(255,255,255,0.2)), url(${HERO});
  background-size: cover;
  background-position: center;
  position: relative;
  padding-top: 80px; /* allow header */
`;

const Card = styled.div`
  background: rgba(255,255,255,0.86);
  padding: 2.2rem 2.6rem;
  max-width: 900px;
  border-radius: 14px;
  text-align: center;
  box-shadow: 0 18px 60px rgba(0,0,0,0.08);
`;

const Title = styled.h1`
  font-size: 2.6rem;
  margin-bottom: 0.6rem;
`;

const Lead = styled.p`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.charcoal};
  margin-bottom: 1.2rem;
`;

const Actions = styled.div`
  display:flex;
  gap: 12px;
  justify-content:center;
  margin-top: .8rem;
`;

const Button = styled.a`
  display:inline-block;
  background: ${({ primary, theme }) => primary ? theme.colors.gold : 'transparent'};
  color: ${({ primary }) => primary ? '#fff' : '#2E2E2E'};
  border: ${({ primary, theme }) => primary ? 'none' : `1px solid ${theme.colors.softGray}`};
  padding: 0.7rem 1.4rem;
  border-radius: 8px;
  font-weight: 600;
`;

export default function Hero(){
  return (
    <Section id="hero">
      <Card>
        <Title>Transform Your Moments Into Magic</Title>
        <Lead>Event décor, curated rentals, and full styling for intimate weddings, birthdays, and brand events.</Lead>
        <Actions>
          <Button href="#gallery" primary>View Work</Button>
          <Button href="#contact">Book Inquiry</Button>
        </Actions>
      </Card>
    </Section>
  );
}
