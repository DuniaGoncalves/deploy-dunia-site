import styled from 'styled-components'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const Nav = styled.nav`
  position:sticky;top:14px;z-index:40;padding:8px 20px;background:transparent;backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto
`
const Left = styled.div`display:flex;align-items:center;gap:12px`
const Logo = styled(Link)`
  display:flex;align-items:center;gap:10px;font-weight:700;font-family:'Montserrat';font-size:20px;color:${({theme})=>theme.text};
  background:linear-gradient(90deg, ${({theme}) => theme.secondary}, ${({theme}) => theme.accent});
  -webkit-background-clip:text;background-clip:text;color:transparent;
`
const Center = styled.div`position:relative;flex:1;display:flex;align-items:center;justify-content:center`
const BackButton = styled(Link)`color:${({theme})=>theme.text};opacity:0.85;padding:6px 8px;border-radius:8px;font-weight:600;font-size:16px;text-decoration:none;
  &:hover{background:rgba(255,255,255,0.03)}
`
const NavLinks = styled.div`display:flex;gap:14px;align-items:center`
const LinkItem = styled.a`
  color:${({theme})=>theme.text};opacity:0.9;padding:8px;border-radius:8px;font-weight:600;font-size:14px;transition:all 160ms ease;
  &:hover{transform:translateY(-3px);box-shadow:0 6px 20px rgba(0,0,0,0.25)}
`

export default function Navbar({toggleTheme, mode}){
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <Nav>
      {isHome ? (
        <>
          <Left>
            <Logo to="/">🚀<span style={{marginLeft:6}}>DeployDunia</span></Logo>
          </Left>
          <NavLinks className="container">
            <div style={{display:'flex',gap:12,alignItems:'center',marginLeft:'auto'}}>
              <LinkItem href="#services">Services</LinkItem>
              <LinkItem href="#work">Work</LinkItem>
              <LinkItem href="#about">About</LinkItem>
              <LinkItem href="#contact">Contact</LinkItem>
              <ThemeToggle toggleTheme={toggleTheme} mode={mode} />
            </div>
          </NavLinks>
        </>
      ) : (
        <>
          <Left>
            <BackButton to="/">←</BackButton>
          </Left>
          {/* <Center>
            <Logo to="/">🚀<span style={{marginLeft:6}}>DeployDunia</span></Logo>
          </Center> */}
        </>
      )}
    </Nav>
  )
}
