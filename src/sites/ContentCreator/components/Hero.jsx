import React from 'react';
import styled, { keyframes } from 'styled-components';

/* Background photo (artist at work / content) */
const BG = 'https://images.unsplash.com/photo-1520975915913-8b1e8b3f6f13?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3&s=7c2d9f7421b0a1c3d2e4f6b7a8c9d0e1';

const breathe = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
  100% { transform: translateY(0); }
`;

const Section = styled.section`
  min-height: 80vh;
  display:flex;
  align-items:center;
  justify-content:center;
  padding: 4rem 1rem;
  background: radial-gradient(800px 400px at 10% 20%, rgba(107,227,255,0.06), transparent 10%),
              radial-gradient(700px 350px at 90% 70%, rgba(255,92,124,0.06), transparent 10%),
              url(${BG}) center/cover no-repeat;
`;

const Card = styled.div`
  max-width: 1100px;
  display:grid;
  grid-template-columns: 1fr 420px;
  gap: 2rem;
  align-items:center;
  background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02));
  padding: 2rem;
  border-radius: 14px;
  box-shadow: 0 30px 80px rgba(0,0,0,0.6);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Left = styled.div``;

const Title = styled.h1`
  font-size: 2.4rem;
  margin-bottom: 0.6rem;
  background: linear-gradient(90deg, ${({theme})=>theme.colors.accent1}, ${({theme})=>theme.colors.accent2});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Lead = styled.p`
  color: ${({theme}) => theme.colors.muted};
  margin-bottom: 1rem;
`;

const Buttons = styled.div`
  display:flex;
  gap: 12px;
  margin-top: 1rem;
`;

const CTA = styled.a`
  padding: 0.7rem 1.2rem;
  border-radius: 10px;
  font-weight: 700;
  background: ${({primary,theme}) => primary ? `linear-gradient(90deg, ${theme.colors.accent1}, ${theme.colors.accent2})` : 'transparent'};
  color: ${({primary}) => primary ? '#0f0f12' : '#fff'};
  border: ${({primary}) => primary ? 'none' : '1px solid rgba(255,255,255,0.12)'};
`;

const Right = styled.div`
  display:flex;
  flex-direction:column;
  gap: 12px;
  align-items:center;
`;

const Thumb = styled.div`
  width: 100%;
  height: 240px;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  border: 1px solid rgba(255,255,255,0.04);
  box-shadow: 0 18px 60px rgba(0,0,0,0.6);
  animation: ${breathe} 6s ease-in-out infinite;
  display:flex;
  align-items:center;
  justify-content:center;
  color: rgba(255,255,255,0.9);
  font-weight: 700;
`;

export default function Hero(){
  return (
    <Section id="hero">
      <Card>
        <Left>
          <Title>Hi — I’m [Creator Name]. I make snackable videos & brand content.</Title>
          <Lead>Short-form video, product photography, sponsored content, and creator strategy. Clean, bold, fast turnaround.</Lead>
          <Buttons>
            <CTA href="#work" primary>View Work</CTA>
            <CTA href="#contact">Work With Me</CTA>
          </Buttons>
        </Left>

        <Right>
          <Thumb>Featured Reel (thumbnail)</Thumb>
          <div style={{display:'flex', gap:8, width:'100%'}}>
            <div style={{flex:1, height:80, borderRadius:8, background:'linear-gradient(90deg,#ff5c7c,#6be3ff)'}} />
            <div style={{flex:1, height:80, borderRadius:8, background:'linear-gradient(90deg,#6be3ff,#ff5c7c)'}} />
          </div>
        </Right>
      </Card>
    </Section>
  );
}
