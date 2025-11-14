import styled from 'styled-components'
import { Link } from 'react-router-dom'

const Section = styled.section`padding:80px 20px;min-height:60vh;`
const PortfolioGrid = styled.div`display:flex;justify-content:center;flex-wrap:wrap;gap:2rem;padding:4rem 2rem;`
const Card = styled(Link)`
  display:block;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  width: 300px;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  text-decoration: none;
  &:hover{ transform: translateY(-5px); box-shadow: 0 0 20px ${({theme})=>theme.secondary}; }
`

const Title = styled.h4`margin:0 0 8px;font-family:'Montserrat'`
const Desc = styled.p`margin:0;opacity:0.85;font-size:14px`
const Thumb = styled.img`width:100%;height:140px;object-fit:cover;border-radius:8px;margin-bottom:12px;background:linear-gradient(135deg, ${p=>p.theme.secondary}22, ${p=>p.theme.accent}12);`

const AnimatedCard = styled.div`
  opacity:0;transform:translateY(14px) scale(0.98);transition:all 520ms cubic-bezier(.2,.9,.2,1);
  &.in-view{opacity:1;transform:translateY(0) scale(1)}
`

export default function Portfolio(){
  // simple ref + intersection observer for entrance animations
  const items = [
    {to:'/coffee-shop',title:'Coffee Shop Demo',desc:'Cozy cafe landing with menu',img:'/images/coffee.svg'},
    {to:'/event-rentals',title:'Event Rentals Demo',desc:'Elegant product gallery',img:'/images/event.svg'},
    {to:'/content-creator',title:'Content Creator Demo',desc:'Creator portfolio & services',img:'/images/creator.svg'},
  ]
  const refs = []
  function setRef(el){ if(el) refs.push(el) }
  // attach observer on mount
  if (typeof window !== 'undefined'){
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in-view') })
    },{threshold:0.12})
    setTimeout(()=>refs.forEach(r=>r && obs.observe(r)),50)
  }

  return (
    <Section id="work" className="container">
      <h2 style={{marginBottom:18}}>Selected Work</h2>
      <PortfolioGrid>
        {items.map((it,i)=> (
          <AnimatedCard key={i} ref={setRef}>
            <Card to={it.to}>
              <Thumb src={it.img} alt={it.title} />
              <Title>{it.title}</Title>
              <Desc>{it.desc}</Desc>
            </Card>
          </AnimatedCard>
        ))}
      </PortfolioGrid>
    </Section>
  )
}
