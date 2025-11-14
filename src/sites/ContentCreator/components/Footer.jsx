import React from 'react';
import styled from 'styled-components';

const Foot = styled.footer`
  padding: 2rem 1rem;
  text-align:center;
  color: ${({theme}) => theme.colors.muted};
  border-top: 1px solid rgba(255,255,255,0.03);
`;

export default function Footer(){
  return (
    <Foot>
      <div style={{fontWeight:700}}>Creator Spotlight</div>
      <div style={{marginTop:8}}>© {new Date().getFullYear()} Creator Spotlight</div>
    </Foot>
  );
}
