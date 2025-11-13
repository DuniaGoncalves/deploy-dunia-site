import styled from 'styled-components'

const Section = styled.section`padding:80px 20px;min-height:60vh;`
const Grid = styled.div`display:grid;grid-template-columns:repeat(3,1fr);gap:20px;@media(max-width:900px){grid-template-columns:1fr}`
const Card = styled.a`display:block;background:${({theme})=>theme.card};border-radius:10px;padding:12px;overflow:hidden;transition:transform 220ms,box-shadow 220ms;text-decoration:none;color:inherit;&&:hover{transform:translateY(-8px) scale(1.02);box-shadow:0 20px 50px rgba(0,0,0,0.45)}
`
const Img = styled.div`background:linear-gradient(135deg,rgba(139,92,246,0.18),rgba(0,217,255,0.08));height:140px;border-radius:8px;margin-bottom:12px`
const Title = styled.h4`margin:0;font-family:'Montserrat'`
const Desc = styled.p`margin:6px 0 0;opacity:0.85;font-size:14px`

export default function Portfolio(){
  const sample = [
    {title:'Project One',desc:'Fast landing page',link:'#'},
    {title:'Project Two',desc:'E-commerce experience',link:'#'},
    {title:'Project Three',desc:'Design system',link:'#'},
  ]
  return (
    <Section id="work" className="container">
      <h2 style={{marginBottom:18}}>Selected Work</h2>
      <Grid>
        {sample.map((s,i)=> (
          <Card key={i} href={s.link}>
            <Img />
            <Title>{s.title}</Title>
            <Desc>{s.desc}</Desc>
          </Card>
        ))}
      </Grid>
    </Section>
  )
}
