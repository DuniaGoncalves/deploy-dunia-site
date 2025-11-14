import { createGlobalStyle } from 'styled-components'

export const darkTheme = {
  body: '#1a0f2e',
  text: '#e6eef8',
  accent: '#00d9ff',
  secondary: '#8b5cf6',
  soft: '#e0f2fe',
  card: 'rgba(255,255,255,0.03)',
  backdrop: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(0,217,255,0.04))'
}

export const lightTheme = {
  body: '#fafafa',
  text: '#1a0f2e',
  accent: '#8b5cf6',
  secondary: '#00d9ff',
  soft: '#0f172a',
  card: 'rgba(10,10,10,0.04)',
  backdrop: 'linear-gradient(135deg, rgba(139,92,246,0.06), rgba(0,217,255,0.03))'
}

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Montserrat:wght@600;700&display=swap');

  :root{
    --transition: 250ms cubic-bezier(.2,.9,.2,1);
    --color-body: ${({ theme }) => theme.body};
    --color-text: ${({ theme }) => theme.text};
    --color-accent: ${({ theme }) => theme.accent};
    --color-secondary: ${({ theme }) => theme.secondary};
    --color-card: ${({ theme }) => theme.card};
    --color-soft: ${({ theme }) => theme.soft};
  }

  *{box-sizing:border-box}
  html,body,#root{height:100%;}
  body{
    margin:0;
    font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    transition: background var(--transition), color var(--transition);
    -webkit-font-smoothing:antialiased;
    -moz-osx-font-smoothing:grayscale;
  }

  /* ensure global elements follow the current theme (override plain CSS files) */
  #root, main, header, section{background:transparent;color:inherit}

  /* Links */
  a{ color: ${({ theme }) => theme.accent}; transition: color 200ms; }
  a:hover{ color: ${({ theme }) => theme.secondary}; }

  /* Buttons */
  button{
    background: ${({ theme }) => theme.card};
    color: ${({ theme }) => theme.text};
    border: 1px solid transparent;
    transition: background var(--transition), color var(--transition), border-color var(--transition);
  }
  button:hover{ filter:brightness(1.03) }

  /* Inputs */
  input, textarea{
    background: transparent;
    color: ${({ theme }) => theme.text};
    border: 1px solid rgba(255,255,255,0.06);
    transition: border-color var(--transition), background var(--transition);
  }

  /* utility classes from other CSS files */
  .card{ background: ${({ theme }) => theme.card} !important; color: ${({ theme }) => theme.text} !important }
  .read-the-docs{ color: ${({ theme }) => theme.soft} }

  h1,h2,h3{font-family:'Montserrat', 'Inter', sans-serif;margin:0}

  a{color:inherit;text-decoration:none}

  .container{max-width:1100px;margin:0 auto;padding:0 20px}

  /* utility */
  .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
`;