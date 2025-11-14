import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.sans};
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.charcoal};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    line-height: 1.5;
  }

  a { color: inherit; text-decoration: none; }
  img { display: block; max-width: 100%; height: auto; }
  h1,h2,h3,h4 { font-family: ${({ theme }) => theme.fonts.serif}; color: ${({ theme }) => theme.colors.charcoal}; }
  p { margin: 0 0 1rem 0; color: ${({ theme }) => theme.colors.charcoal}; }
`;
