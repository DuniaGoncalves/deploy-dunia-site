import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1200px;
  margin: 3rem auto;
  padding: 0 1rem;
`;

const TitleRow = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom: 1rem;
`;

const Grid = styled.div`
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  @media (max-width:1000px){ grid-template-columns: repeat(2, 1fr); }
  @media (max-width:700px){ grid-template-columns: 1fr; }
`;

const Card = styled.a`
  display:block;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  height: 260px;
  position: relative;
  box-shadow: 0 20px 60px rgba(0,0,0,0.6);
`;

const Overlay = styled.div`
  position:absolute;
  left:0; right:0; bottom:0;
  padding: 12px;
  background: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.5));
  color: white;
`;

const THUMBS = [
  'https://images.unsplash.com/photo-1533681802078-7f8f0b4fb6d5?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=0a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5',
  'https://images.unsplash.com/photo-1520975915913-8b1e8b3f6f13?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7c2d9f7421b0a1c3d2e4f6b7a8c9d0e1',
  'https://images.unsplash.com/photo-1504814532846-9fbf6d0b2a5a?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3c2b1a0f9e8d7c6b5a4f3e2d1c0b0a9f'
];

export default function WorkGrid(){
  return (
    <Section id="work">
      <TitleRow>
        <h2>Selected Work</h2>
        <div style={{color: 'rgba(255,255,255,0.6)'}}>Short-form reels & product content</div>
      </TitleRow>

      <Grid>
        {Array.from({length:6}).map((_,i) => (
          <Card key={i} href="#contact" style={{backgroundImage:`url(${THUMBS[i % THUMBS.length]})`, backgroundSize:'cover', backgroundPosition:'center'}}>
            <Overlay>
              <div style={{fontWeight:700}}>Reel Title #{i+1}</div>
              <div style={{fontSize:'.9rem', opacity:.9}}>Brand collab • 15s</div>
            </Overlay>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
