import React, { useState } from 'react';
import styled from 'styled-components';

const Section = styled.section`
  max-width: 900px;
  margin: 3rem auto 6rem;
  padding: 2rem;
  background: ${({theme}) => theme.colors.blush};
  border-radius: 12px;
  box-shadow: 0 18px 60px rgba(0,0,0,0.06);
`;

const Form = styled.form`
  display:grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  @media (max-width:900px){ grid-template-columns: 1fr; }
`;

const Input = styled.input`
  padding: 0.9rem;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.06);
`;

const Textarea = styled.textarea`
  padding: 0.9rem;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.06);
  grid-column: 1 / -1;
  min-height: 120px;
`;

const Btn = styled.button`
  grid-column: 1 / -1;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  border: none;
  background: ${({theme}) => theme.colors.gold};
  color: white;
  font-weight: 700;
  cursor: pointer;
`;

export default function ContactForm(){
  const [form, setForm] = useState({name:'', email:'', date:'', type:'', notes:''});
  const onChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const onSubmit = (e) => {
    e.preventDefault();
    if(!form.name || !form.email){
      alert('Please include name and email.');
      return;
    }
    // Demo: show success message. Replace with Netlify forms or API in production.
    alert('Thanks! We received your inquiry (demo).');
    setForm({name:'', email:'', date:'', type:'', notes:''});
  };

  return (
    <Section id="contact">
      <h2 style={{marginBottom: '.6rem'}}>Get in touch</h2>
      <p style={{marginBottom: '1rem'}}>Tell us about your event and we'll follow up about availability and next steps.</p>

      <Form onSubmit={onSubmit}>
        <Input name="name" placeholder="Your name" value={form.name} onChange={onChange} />
        <Input name="email" placeholder="Email" value={form.email} onChange={onChange} />
        <Input name="date" placeholder="Event date (optional)" value={form.date} onChange={onChange} />
        <Input name="type" placeholder="Event type (wedding, shower, birthday)" value={form.type} onChange={onChange} />
        <Textarea name="notes" placeholder="Tell us more..." value={form.notes} onChange={onChange} />
        <Btn type="submit">Request Availability</Btn>
      </Form>
    </Section>
  );
}
