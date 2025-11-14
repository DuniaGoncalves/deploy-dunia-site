import styled from 'styled-components'

const Section = styled.section`padding:80px 20px;min-height:60vh;display:flex;align-items:center;justify-content:center;`
const Title = styled.h1`font-family:'Montserrat';font-size:48px;background:linear-gradient(90deg,${({theme})=>theme.secondary},${({theme})=>theme.accent});-webkit-background-clip:text;color:transparent;margin:0`

export default function CreatorHero(){
  return (
    <Section>
      <div className="container">
        <Title>Creator Studio</Title>
        <p>Showcase, grow, and monetize your work</p>
      </div>
    </Section>
  )
}
