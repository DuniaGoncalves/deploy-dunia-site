import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;display:flex;gap:20px;align-items:center;@media(max-width:800px){flex-direction:column}`
const Img = styled.div`width:160px;height:160px;border-radius:12px;background:linear-gradient(135deg,rgba(139,92,246,0.2),rgba(0,217,255,0.08))`
const Txt = styled.div`flex:1`

export default function About(){
  return (
    <Section className="container">
      <Img />
      <Txt>
        <h3>Our Story</h3>
        <p>We source ethically and roast locally. Cozy seats and friendly baristas await.</p>
      </Txt>
    </Section>
  )
}
