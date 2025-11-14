import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1100px;
  margin: 3.2rem auto;
  padding: 1rem;
`;

const Grid = styled.div`
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 900px){
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: linear-gradient(180deg, ${({theme})=>theme.colors.white}, ${({theme})=>theme.colors.blush});
  padding: 1.6rem;
  border-radius: 12px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.06);
  min-height: 180px;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
`;

const Icon = styled.div`
  font-size: 1.6rem;
  margin-bottom: 0.6rem;
`;

const H = styled.h3` margin: 0 0 0.6rem 0; `;
const P = styled.p` color: ${({theme})=>theme.colors.charcoal}; opacity: .9; `;

export default function Services(){
  const services = [
    {title: 'Balloon & Garland Styling', desc: 'Custom installation and on-site styling for every event.'},
    {title: 'Rentals & Props', desc: 'Tables, chairs, linens, signage and curated tabletop pieces.'},
    {title: 'Event Styling + Setup', desc: 'Full-service styling: concept to clean-up for small to medium events.'}
  ];

  return (
    <Section id="services">
      <h2 style={{textAlign:'center', marginBottom: '1rem'}}>Our Services</h2>
      <Grid>
        {services.map((s, i) => (
          <Card key={i}>
            <div>
              <Icon>✨</Icon>
              <H>{s.title}</H>
              <P>{s.desc}</P>
            </div>
            <div style={{alignSelf:'flex-end'}}>
              <a href="#contact" style={{fontSize:'.95rem', color: '#C9A96E'}}>Request Quote →</a>
            </div>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
