import styled from 'styled-components'
import ThemeToggle from './ThemeToggle'

const Nav = styled.nav`
  position:sticky;top:14px;z-index:40;padding:8px 20px;background:transparent;backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto
`
const Left = styled.div`display:flex;align-items:center;gap:12px`
const Logo = styled.a`
  display:flex;align-items:center;gap:10px;font-weight:700;font-family:'Montserrat';font-size:20px;color:${({theme})=>theme.text};
  background:linear-gradient(90deg,#b084ff,#00d9ff);-webkit-background-clip:text;background-clip:text;color:transparent;
`
const NavLinks = styled.div`display:flex;gap:14px;align-items:center`
const Link = styled.a`
  color:${({theme})=>theme.text};opacity:0.9;padding:8px;border-radius:8px;font-weight:600;font-size:14px;transition:all 160ms ease;
  &:hover{transform:translateY(-3px);box-shadow:0 6px 20px rgba(0,0,0,0.25)}
`

export default function Navbar({toggleTheme, mode}){
  return (
    <Nav>
      <Left>
        <Logo href="#hero">🚀<span style={{marginLeft:6}}>DeployDunia</span></Logo>
      </Left>
      <NavLinks className="container">
        <div style={{display:'flex',gap:12,alignItems:'center',marginLeft:'auto'}}>
          <Link href="#services">Services</Link>
          <Link href="#work">Work</Link>
          <Link href="#about">About</Link>
          <Link href="#contact">Contact</Link>
          <ThemeToggle toggleTheme={toggleTheme} mode={mode} />
        </div>
      </NavLinks>
    </Nav>
  )
}
