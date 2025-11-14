import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;`

export default function About(){
  return (
    <Section className="container">
      <h3>About the Creator</h3>
      <p>Producer & storyteller building great content.</p>
    </Section>
  )
}
