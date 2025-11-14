import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1100px;
  margin: 2.5rem auto;
  padding: 2rem 1rem;
  display:flex;
  gap: 2rem;
  align-items:center;

  @media (max-width: 900px){
    flex-direction: column;
  }
`;

const Text = styled.div`
  flex: 1;
`;

const Image = styled.div`
  flex: 1;
  min-height: 260px;
  border-radius: 12px;
  background-image: url('https://images.unsplash.com/photo-1459257831348-f0cdd359235f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2b9b9d2c15b5b4f68f8f83d95b0d794e');
  background-size: cover;
  background-position: center;
  box-shadow: 0 12px 30px ${({theme}) => theme.colors.shadow};
`;

const Title = styled.h2`
  font-family: 'Montserrat', sans-serif;
  margin-bottom: .6rem;
`;

const P = styled.p`
  color: ${({ theme }) => theme.colors.muteText};
  line-height: 1.6;
`;

export default function About(){
  return (
    <Section id="about">
      <Text>
        <Title>About Caffeine & Co.</Title>
        <P>
          Caffeine & Co. is a minimal modern café focused on sustainably sourced beans and simple seasonal menus.
          We provide a calm environment for remote work, neighborhood meetups, and leisurely weekends.
        </P>
        <P>
          Our roasts are curated by local roasters and our menu changes with small-batch seasonal ingredients.
        </P>
      </Text>
      <Image aria-hidden />
    </Section>
  );
}
