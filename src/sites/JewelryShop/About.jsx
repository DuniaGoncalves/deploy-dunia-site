import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;`

export default function About(){
  return (
    <Section className="container">
      <h3>About Moon & Metal</h3>
      <p>Handcrafted by artisans. Each piece tells a story.</p>
    </Section>
  )
}
