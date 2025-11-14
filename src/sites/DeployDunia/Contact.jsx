import styled from 'styled-components'
import { useState } from 'react'

const Section = styled.section`padding:80px 20px 120px;min-height:40vh;`
const Form = styled.form`max-width:640px;display:flex;flex-direction:column;gap:12px`
const Input = styled.input`padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.06);background:transparent;color:inherit`
const Textarea = styled.textarea`padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.06);background:transparent;color:inherit;min-height:120px`
const Btn = styled.button`padding:12px 16px;border-radius:10px;border:none;background:linear-gradient(90deg,rgba(139,92,246,0.9),rgba(0,217,255,0.9));color:${({theme})=> theme.body};font-weight:700;cursor:pointer;transition:transform 160ms;&:hover{transform:translateY(-3px);filter:brightness(1.03)}`

export default function Contact(){
  const [values,setValues] = useState({name:'',email:'',message:''})
  const [sent,setSent] = useState(false)
  function onChange(e){setValues(v=>({...v,[e.target.name]:e.target.value}))}
  function onSubmit(e){e.preventDefault();if(!values.name||!values.email){alert('Please provide name and email');return}setSent(true)}

  return (
    <Section id="contact" className="container">
      <h2 style={{marginBottom:18}}>Contact</h2>
      <Form onSubmit={onSubmit}>
        <Input name="name" placeholder="Your name" value={values.name} onChange={onChange} />
        <Input name="email" placeholder="Your email" value={values.email} onChange={onChange} />
        <Textarea name="message" placeholder="Message" value={values.message} onChange={onChange} />
        <Btn type="submit">{sent? 'Sent' : 'Send Message'}</Btn>
      </Form>
    </Section>
  )
}
