import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1200px;
  margin: 3rem auto;
  padding: 0 1rem;
`;

const TitleRow = styled.div`
  display:flex;
  align-items:center;
  justify-content:space-between;
  margin-bottom: 1rem;
`;

const Grid = styled.div`
  column-count: 3;
  column-gap: 12px;

  @media (max-width: 1100px) { column-count: 2; }
  @media (max-width: 700px) { column-count: 1; }
`;

const Item = styled.div`
  display:inline-block;
  width: 100%;
  margin: 0 0 12px;
  break-inside: avoid;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 12px 40px rgba(0,0,0,0.06);

  &:hover > .overlay { opacity: 1; transform: translateY(0); }
`;

const Img = styled.div`
  background-size: cover;
  background-position: center;
  padding-top: 70%; /* aspect ratio */
`;

const Overlay = styled.div`
  position: absolute;
  left: 0; right: 0; bottom: 0;
  padding: 12px;
  background: linear-gradient(180deg, rgba(0,0,0,0.0), rgba(0,0,0,0.35));
  color: white;
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.28s;
`;

const PHOTOS = [
  'https://images.unsplash.com/photo-1600891964582-3d52f6b2a8b7?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2e8f0c0423831f8f2e3a9b6a7a8c5d9c',
  'https://images.unsplash.com/photo-1533777324565-a040eb52fac2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=a6b1a9e7a2a6d1f2c3a4f5b6d7e8c1b0',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d',
  'https://images.unsplash.com/photo-1533777324565-a040eb52fac2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=a6b1a9e7a2a6d1f2c3a4f5b6d7e8c1b0',
  'https://images.unsplash.com/photo-1541424788849-1d5b1ee1b9f8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c'
];

export default function Gallery(){
  return (
    <Section id="gallery">
      <TitleRow>
        <h2>Portfolio</h2>
        <div style={{color:'#7a5a40'}}>Curated event highlights</div>
      </TitleRow>

      <Grid>
        {PHOTOS.map((p,i) => (
          <Item key={i}>
            <Img style={{backgroundImage:`url(${p})`}} />
            <Overlay className="overlay">
              <div style={{fontSize:'0.95rem', fontWeight:600}}>Event Highlight</div>
              <div style={{fontSize:'0.85rem'}}>View setup & details</div>
            </Overlay>
          </Item>
        ))}
      </Grid>
    </Section>
  );
}
