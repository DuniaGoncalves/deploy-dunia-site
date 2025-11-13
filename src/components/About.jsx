import styled from 'styled-components'

const Section = styled.section`padding:80px 20px;min-height:50vh;display:flex;align-items:center;`
const Row = styled.div`display:flex;gap:30px;align-items:center;@media(max-width:900px){flex-direction:column;text-align:center}`
const Img = styled.div`width:160px;height:160px;border-radius:12px;background:linear-gradient(135deg, ${props => props.theme.secondary}22, ${props => props.theme.accent}12)`
const Txt = styled.div`flex:1`
const H = styled.h3`margin:0 0 10px 0;font-family:'Montserrat'`
const P = styled.p`margin:0;opacity:0.9`

export default function About(){
  return (
    <Section id="about" className="container">
      <Row>
        <Img />
        <Txt>
          <H>About</H>
          <P>I'm a builder focused on creating performant, accessible websites and delightful UX. I blend design sensibilities with modern frontend engineering to ship fast.</P>
        </Txt>
      </Row>
    </Section>
  )
}
