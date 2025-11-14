import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1100px;
  margin: 3rem auto;
  padding: 1rem;
`;

const Wrap = styled.div`
  display:flex;
  gap: 24px;
  align-items:center;
  @media (max-width: 900px){ flex-direction: column-reverse; gap: 12px; }
`;

const Img = styled.div`
  flex: 1;
  min-height: 300px;
  border-radius: 12px;
  background-image: url('https://images.unsplash.com/photo-1496317899792-9d7dbcd928a1?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=3f1f2e3b4c5d6a7b8c9d0e1f2a3b4c5d');
  background-size: cover;
  background-position: center;
  box-shadow: 0 12px 40px rgba(0,0,0,0.06);
`;

const Card = styled.div`
  flex: 1;
  background: ${({theme}) => theme.colors.blush};
  padding: 1.8rem;
  border-radius: 12px;
  box-shadow: 0 18px 60px rgba(0,0,0,0.06);
`;

const Badge = styled.div`
  display:inline-block;
  padding: 6px 12px;
  border-radius: 999px;
  background: ${({theme}) => theme.colors.white};
  color: ${({theme}) => theme.colors.charcoal};
  font-weight:700;
  font-size: .85rem;
  margin-bottom: 12px;
`;

export default function FeaturedPackage(){
  return (
    <Section id="package">
      <Wrap>
        <Img aria-hidden />
        <Card>
          <Badge>Featured Package</Badge>
          <h3 style={{marginBottom: '0.6rem'}}>Intimate Event Styling</h3>
          <p style={{marginBottom:'1rem'}}>Perfect for small gatherings and milestone moments. Includes concept design, rentals, installation, and breakdown.</p>
          <ul style={{marginBottom:'1rem'}}>
            <li>Custom balloon garland or floral installation</li>
            <li>Tabletop styling + linens</li>
            <li>2-hour on-site setup + 1-hour teardown</li>
          </ul>
          <a href="#contact" style={{display:'inline-block', padding:'0.7rem 1.2rem', background: '#C9A96E', color:'#fff', borderRadius:8}}>Request Availability</a>
        </Card>
      </Wrap>
    </Section>
  );
}
