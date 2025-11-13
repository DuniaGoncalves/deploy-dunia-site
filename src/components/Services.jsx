import styled from 'styled-components'

const Section = styled.section`padding:80px 20px 40px;min-height:60vh;`
const Grid = styled.div`display:grid;grid-template-columns:repeat(3,1fr);gap:20px;@media(max-width:900px){grid-template-columns:1fr}`
const Card = styled.div`
  background:${({theme})=>theme.card};padding:20px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,0.35);transition:transform 250ms,cubic-bezier(.2,.9,.2,1),box-shadow 250ms;display:flex;flex-direction:column;gap:12px;align-items:flex-start;
  &:hover{transform:translateY(-8px) scale(1.02);box-shadow:0 18px 40px rgba(0,0,0,0.45);}
`
const K = styled.h3`margin:0;font-family:'Montserrat';font-size:18px;`
const P = styled.p`margin:0;opacity:0.85`

export default function Services(){
  return (
    <Section id="services" className="container">
      <h2 style={{marginBottom:18}}>Services</h2>
      <Grid>
        <Card>
          <K>Starter Site</K>
          <P>Quick deployable starter website with performance-first setup.</P>
        </Card>
        <Card>
          <K>Business Site</K>
          <P>Polished multi-page presence with SEO and analytics integrated.</P>
        </Card>
        <Card>
          <K>Full Brand Presence</K>
          <P>Design system, content strategy, and ongoing deployment support.</P>
        </Card>
      </Grid>
    </Section>
  )
}
