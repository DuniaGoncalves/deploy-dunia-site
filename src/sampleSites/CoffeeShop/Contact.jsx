import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;`
const Row = styled.div`display:flex;gap:12px;@media(max-width:700px){flex-direction:column}`
const Card = styled.div`padding:12px;border-radius:8px;background:${({theme})=>theme.card}`

export default function Contact(){
  return (
    <Section className="container">
      <h3>Contact</h3>
      <Row>
        <Card>Address: 123 Coffee Lane</Card>
        <Card>Phone: (555) 123-4567</Card>
      </Row>
    </Section>
  )
}
