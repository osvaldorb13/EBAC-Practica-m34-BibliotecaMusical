import { createGlobalStyle } from "styled-components";
import Theme from "./index";

const GlobalStyle = createGlobalStyle`
  body {
    font-family: ${Theme.fonts.base};
    background-color: ${Theme.colors.background};
  }



`;

export { GlobalStyle };
