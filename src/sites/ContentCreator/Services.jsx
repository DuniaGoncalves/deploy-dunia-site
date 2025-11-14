import styled from 'styled-components'

const Section = styled.section`padding:40px 20px;`
const List = styled.ul`list-style:none;padding:0`
const Item = styled.li`padding:10px;background:${({theme})=>theme.card};margin-bottom:10px;border-radius:8px`

export default function Services(){
  return (
    <Section className="container">
      <h3>Services</h3>
      <List>
        <Item>Content Strategy</Item>
        <Item>Sponsorship Packages</Item>
      </List>
    </Section>
  )
}
