import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}
`

const Section = styled.section`
  min-height:100vh;display:flex;align-items:center;justify-content:center;padding:80px 20px;position:relative;overflow:hidden
`
const Backdrop = styled.div`
  position:absolute;inset:0;pointer-events:none;background:radial-gradient(800px 600px at 10% 10%, rgba(139,92,246,0.08), transparent 10%), radial-gradient(700px 500px at 90% 90%, rgba(0,217,255,0.04), transparent 10%);
`
const Content = styled.div`z-index:3;text-align:center;max-width:900px`
const Title = styled.h1`
  font-size:64px;line-height:1;letter-spacing:-1px;margin-bottom:12px;background:linear-gradient(90deg, ${({theme})=>theme.secondary}, ${({theme})=>theme.accent});-webkit-background-clip:text;background-clip:text;color:transparent;font-family:'Montserrat';animation:${fadeIn} 900ms ease both;
`
const Tag = styled.p`opacity:0.85;font-size:18px;margin-top:8px;animation:${fadeIn} 1100ms ease both`

export default function Hero(){
  return (
    <Section id="hero">
      <Backdrop />
      <Content className="container">
        <Title>DeployDunia</Title>
        <Tag>Design. Code. Deploy.</Tag>
      </Content>
    </Section>
  )
}
