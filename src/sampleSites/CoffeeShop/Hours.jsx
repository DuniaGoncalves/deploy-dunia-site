import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 900px;
  margin: 2.5rem auto;
  padding: 2rem 1rem;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  box-shadow: 0 12px 30px ${({ theme }) => theme.colors.shadow};
`;

const Row = styled.div`
  display:flex;
  justify-content:space-between;
  padding:0.6rem 0;
  border-bottom: 1px dashed rgba(0,0,0,0.04);
  &:last-child { border-bottom: none; }
`;

export default function Hours(){
  return (
    <Section id="hours" aria-labelledby="hoursHeading">
      <h3 id="hoursHeading" style={{fontFamily:'Montserrat'}}>Hours & Location</h3>
      <p style={{color: 'var(--muted)', marginTop: 6}}>Find us in the neighborhood — stop by for a cup.</p>

      <div style={{marginTop: 12}}>
        <Row><div>Monday — Friday</div><div>7:00am — 6:00pm</div></Row>
        <Row><div>Saturday</div><div>8:00am — 5:00pm</div></Row>
        <Row><div>Sunday</div><div>8:30am — 3:30pm</div></Row>
      </div>

      <div style={{marginTop: 12}}>
        <strong>Address:</strong>
        <div>123 Brew Lane, Neighborhood City</div>
      </div>
    </Section>
  );
}
