import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;`
const Grid = styled.div`display:grid;grid-template-columns:repeat(2,1fr);gap:16px;@media(max-width:700px){grid-template-columns:1fr}`
const Item = styled.div`padding:12px;border-radius:8px;background:${({theme})=>theme.card}`
const Name = styled.div`font-weight:700`
const Price = styled.div`opacity:0.85`

export default function Menu(){
  const items = [
    {name:'Espresso',price:'$3'},
    {name:'Cappuccino',price:'$4.5'},
    {name:'Latte',price:'$4.5'},
    {name:'Cold Brew',price:'$4'},
  ]
  return (
    <Section className="container">
      <h3>Menu</h3>
      <Grid>
        {items.map((it,i)=> (
          <Item key={i}><Name>{it.name}</Name><Price>{it.price}</Price></Item>
        ))}
      </Grid>
    </Section>
  )
}
