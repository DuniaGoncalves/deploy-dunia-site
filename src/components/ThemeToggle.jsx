import styled from 'styled-components'

const Toggle = styled.button`
  background: transparent;
  border: 1px solid rgba(255,255,255,0.06);
  color: ${({ theme }) => theme.text};
  padding: 8px 12px;
  border-radius: 999px;
  cursor: pointer;
  display:flex;align-items:center;gap:8px;
  transition: all 180ms ease;
  &:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,0.25)}
`

export default function ThemeToggle({toggleTheme, mode}){
  return <Toggle onClick={toggleTheme} aria-pressed={mode==='light'}>
    {mode==='dark' ? 'Light' : 'Dark'}
  </Toggle>
}
