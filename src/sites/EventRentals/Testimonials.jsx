import React, { useState } from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 900px;
  margin: 3rem auto;
  padding: 1rem;
  text-align: center;
`;

const QuoteCard = styled.div`
  background: ${({theme}) => theme.colors.white};
  padding: 1.6rem;
  border-radius: 10px;
  box-shadow: 0 12px 40px rgba(0,0,0,0.06);
  min-height: 120px;
`;

const Controls = styled.div`
  display:flex;
  gap: 10px;
  justify-content:center;
  margin-top: 1rem;
`;

const Button = styled.button`
  background: ${({ theme }) => theme.colors.gold};
  color: white;
  border: none;
  padding: 0.45rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
`;

const TESTS = [
  { quote: "Shine & Gather turned my backyard into a magazine spread — guests couldn't stop talking.", name: "Lena R." },
  { quote: "On-time, tasteful, and flexible. They made planning so easy.", name: "Marcus P." },
  { quote: "Our baby shower styling was exactly what we wanted — feminine and timeless.", name: "Olivia S." }
];

export default function Testimonials(){
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i+1) % TESTS.length);
  const prev = () => setIdx((i) => (i-1 + TESTS.length) % TESTS.length);

  return (
    <Section id="testimonials">
      <h2>Testimonials</h2>
      <QuoteCard>
        <p style={{fontStyle:'italic'}}>"{TESTS[idx].quote}"</p>
        <div style={{textAlign:'right', marginTop:12, fontWeight:700}}>- {TESTS[idx].name}</div>
      </QuoteCard>

      <Controls>
        <Button onClick={prev}>Prev</Button>
        <Button onClick={next}>Next</Button>
      </Controls>
    </Section>
  );
}
