import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1100px;
  margin: 2.5rem auto;
  padding: 2rem 1rem;
`;

const Grid = styled.div`
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  @media (max-width:900px){ grid-template-columns: repeat(2, 1fr); }
  @media (max-width:600px){ grid-template-columns: 1fr; }
`;

const Img = styled.div`
  height: 220px;
  background-position: center;
  background-size: cover;
  border-radius: 10px;
  box-shadow: 0 10px 30px ${({theme}) => theme.colors.shadow};
`;

const PHOTOS = [
  'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=c28138e6b7e0fe6a9c5cd3ddd0d845f0',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=cb96bd3b6d3b8c6b27c58c1a2f8b5f37',
  'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f2da0f8a5d8f77df2f2a6c2f8d6a1da',
  'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=01d2e36a9d2f3e9bb0bde2b9a45b2aef',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9b7a3b2e6a9f3b9b2f6f6f6d5a6b3d4f',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7b0c1c0b6d0bb7f4f6b1d0b1aa8f7d30'
];

export default function Gallery(){
  return (
    <Section id="gallery">
      <h2 style={{fontFamily:'Montserrat'}}>Gallery</h2>
      <Grid>
        {PHOTOS.map((p, i) => <Img key={i} style={{backgroundImage:`url(${p})`}} />)}
      </Grid>
    </Section>
  );
}
