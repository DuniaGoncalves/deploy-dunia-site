import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1000px;
  margin: 3rem auto;
  padding: 0 1rem;
  display:flex;
  gap: 28px;
  align-items:center;

  @media (max-width:900px){ flex-direction: column; }
`;

const Image = styled.div`
  width: 320px;
  height: 320px;
  border-radius: 12px;
  background: linear-gradient(90deg, rgba(255,92,124,0.12), rgba(107,227,255,0.08));
  display:flex;
  align-items:center;
  justify-content:center;
  font-weight: 700;
`;

const Text = styled.div` flex: 1; `;

export default function About(){
  return (
    <Section id="about">
      <Image aria-hidden>Creator Photo</Image>
      <Text>
        <h2>About</h2>
        <p style={{color:'rgba(255,255,255,0.8)'}}>I’m a short-form video creator focused on lifestyle and product content. I help brands reach engaged audiences with snackable creative — quick turnarounds, reliable delivery, and a track record of strong engagement.</p>
        <p style={{color:'rgba(255,255,255,0.65)'}}>Services include scripting, filming, editing, thumbnail design, and campaign concepting. Available for brand partnerships, UGC, and social strategy sessions.</p>
      </Text>
    </Section>
  );
}
