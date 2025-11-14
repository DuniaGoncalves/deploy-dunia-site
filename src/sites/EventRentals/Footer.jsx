import React from 'react';
import styled from 'styled-components';

const Foot = styled.footer`
  background: transparent;
  padding: 2rem 1rem;
  text-align: center;
  color: ${({theme}) => theme.colors.charcoal};
`;

const Line = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  border-top: 1px solid rgba(0,0,0,0.04);
  padding-top: 1rem;
`;

export default function Footer(){
  return (
    <Foot>
      <Line>
        <div style={{fontFamily: 'DM Serif Text, serif', fontSize: '1.05rem'}}>Shine & Gather</div>
        <div style={{marginTop: 8, fontSize: '.95rem', color:'#7a5a40'}}>© {new Date().getFullYear()} Shine & Gather — All rights reserved</div>
      </Line>
    </Foot>
  );
}
