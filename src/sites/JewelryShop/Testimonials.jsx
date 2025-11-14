import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;`
const Card = styled.div`padding:12px;border-radius:10px;background:${({theme})=>theme.card};margin-bottom:12px`

export default function Testimonials(){
  const items = [
    {name:'A',text:'Beautiful craftsmanship'},
    {name:'B',text:'My favorite ring ever'}
  ]
  return (
    <Section className="container">
      <h3>Testimonials</h3>
      {items.map((t,i)=> <Card key={i}><strong>{t.name}</strong><p>{t.text}</p></Card>)}
    </Section>
  )
}
