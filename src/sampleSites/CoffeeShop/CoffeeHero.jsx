import styled from 'styled-components'

const Section = styled.section`padding:80px 20px;min-height:60vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg, rgba(0,0,0,0.05), transparent);`
const Title = styled.h1`font-family:'Montserrat';font-size:48px;background:linear-gradient(90deg,${({theme})=>theme.secondary},${({theme})=>theme.accent});-webkit-background-clip:text;background-clip:text;color:transparent;margin:0`
const Tag = styled.p`opacity:0.9;margin-top:8px`

export default function CoffeeHero(){
  return (
    <Section>
      <div className="container">
        <Title>Caffeine & Co.</Title>
        <Tag>Handcrafted coffee & cozy spaces</Tag>
      </div>
    </Section>
  )
}
