import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;`
const Grid = styled.div`display:grid;grid-template-columns:repeat(3,1fr);gap:16px;@media(max-width:900px){grid-template-columns:1fr}`
const Card = styled.div`padding:12px;border-radius:10px;background:${({theme})=>theme.card}`

export default function Products(){
  const items = ['Ring','Necklace','Earrings']
  return (
    <Section className="container">
      <h3>Products</h3>
      <Grid>
        {items.map((i)=> <Card key={i}>{i}</Card>)}
      </Grid>
    </Section>
  )
}
