import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { BrowserRouter } from "react-router-dom";

const lamboGold = "#FFC300";
const lamboBlack = "#151515";
const lamboDark = "#232323";
const lamboGreen = "#3DDC97";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: lamboGold },
    secondary: { main: lamboGreen },
    background: {
      default: lamboBlack,
      paper: lamboDark
    },
    text: {
      primary: "#FFFDE4",
      secondary: "#dadad5"
    }
  },
  typography: {
    fontFamily: [
      "Montserrat",
      "Nunito",
      "Roboto",
      "Arial",
      "sans-serif"
    ].join(','),
    h4: { fontWeight: 800, letterSpacing: 2 },
    h5: { fontWeight: 700, letterSpacing: 1.4 }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "24px",
          fontWeight: 600,
        }
      }
    }
  }
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ThemeProvider>
);