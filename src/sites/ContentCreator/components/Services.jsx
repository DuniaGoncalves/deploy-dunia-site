import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1100px;
  margin: 3rem auto;
  padding: 0 1rem;
`;

const Grid = styled.div`
  display:flex;
  gap: 18px;
  flex-wrap:wrap;
`;

const Card = styled.div`
  flex: 1 1 300px;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  padding: 1.2rem;
  border-radius: 12px;
  box-shadow: 0 18px 60px rgba(0,0,0,0.6);
`;

export default function Services(){
  const services = [
    {title: 'Short-form Video', desc:'15–60s editing and optimized hooks.'},
    {title: 'UGC + Product Shoots', desc:'Authentic product demos and reviews.'},
    {title: 'Creator Strategy', desc:'Content calendar and growth plan.'}
  ];

  return (
    <Section id="services">
      <h2>Services</h2>
      <Grid>
        {services.map((s,i)=>(
          <Card key={i}>
            <h3 style={{background:`linear-gradient(90deg, ${i%2? '#6be3ff':'#ff5c7c'}, ${i%2? '#ff5c7c':'#6be3ff'})`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>{s.title}</h3>
            <p style={{color:'rgba(255,255,255,0.8)'}}>{s.desc}</p>
            <a href="#contact" style={{display:'inline-block', marginTop:10, color:'#6be3ff'}}>Book →</a>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
