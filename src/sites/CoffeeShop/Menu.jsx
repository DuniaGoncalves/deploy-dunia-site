import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 1100px;
  margin: 2.5rem auto;
  padding: 2rem 1rem;
`;

const Header = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const Title = styled.h2`
  font-family: 'Montserrat', sans-serif;
  font-size: 1.5rem;
`;

const Grid = styled.div`
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 10px 30px ${({ theme }) => theme.colors.shadow};
  display:flex;
  justify-content:space-between;
  align-items:center;
`;

const Item = styled.div``;
const Name = styled.div`font-weight:600; color:${({theme})=>theme.colors.text};`;
const Desc = styled.div`font-size:0.9rem; color:${({theme})=>theme.colors.muteText};`;
const Price = styled.div`font-weight:700; color:${({theme})=>theme.colors.darkAccent};`;

const menu = [
  {name: 'Espresso', desc: 'Single shot of rich espresso', price: '$2.50'},
  {name: 'Americano', desc: 'Espresso + hot water', price: '$3.00'},
  {name: 'Flat White', desc: 'Microfoam + ristretto', price: '$4.00'},
  {name: 'Cortado', desc: 'Espresso + steamed milk', price: '$3.50'},
  {name: 'Latte', desc: 'Creamy steamed milk + espresso', price: '$4.25'},
  {name: 'Seasonal Latte', desc: 'Rotating flavors, ask barista', price: '$4.75'}
];

export default function Menu(){
  return (
    <Section id="menu">
      <Header>
        <Title>Menu</Title>
        <div style={{color: 'var(--muted)'}}>Seasonal favorites</div>
      </Header>

      <Grid>
        {menu.map((m, i) => (
          <Card key={i}>
            <Item>
              <Name>{m.name}</Name>
              <Desc>{m.desc}</Desc>
            </Item>
            <Price>{m.price}</Price>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
