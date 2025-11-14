import React, { useState } from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 900px;
  margin: 3rem auto 6rem;
  padding: 2rem 1rem;
`;

const Form = styled.form`
  display:grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  @media (max-width:900px){ grid-template-columns: 1fr; }
`;

const Input = styled.input`
  padding: 0.8rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.02);
  color: ${({theme}) => theme.colors.text};
`;

const Textarea = styled.textarea`
  padding: 0.8rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.02);
  color: ${({theme}) => theme.colors.text};
  grid-column: 1 / -1;
  min-height: 120px;
`;

const Btn = styled.button`
  grid-column: 1 / -1;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  border: none;
  background: linear-gradient(90deg, ${({theme})=>theme.colors.accent1}, ${({theme})=>theme.colors.accent2});
  color: #0f0f12;
  font-weight: 700;
  cursor: pointer;
`;

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', details:''});
  const onChange = (e) => setForm({...form, [e.target.name]: e.target.value});
  const onSubmit = (e) => {
    e.preventDefault();
    if(!form.name || !form.email){
      alert('Please provide name and email.');
      return;
    }
    alert('Thanks! Message received (demo).');
    setForm({name:'', email:'', details:''});
  };

  return (
    <Section id="contact">
      <h2>Contact</h2>
      <p style={{color:'rgba(255,255,255,0.7)'}}>Available for collaborations, sponsored content, and consulting.</p>

      <Form onSubmit={onSubmit}>
        <Input name="name" placeholder="Your name" value={form.name} onChange={onChange} />
        <Input name="email" placeholder="Email" value={form.email} onChange={onChange} />
        <Textarea name="details" placeholder="Tell me about the project" value={form.details} onChange={onChange} />
        <Btn type="submit">Send Inquiry</Btn>
      </Form>
    </Section>
  );
}
