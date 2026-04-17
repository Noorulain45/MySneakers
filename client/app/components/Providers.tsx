"use client";
import { Provider } from "react-redux";
import { store } from "../store/store";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const theme = createTheme({
  typography: {
    fontFamily: '"Montserrat", "Helvetica Neue", Arial, sans-serif',
  },
  palette: {
    primary: { main: "#000" },
    secondary: { main: "#e63946" },
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </Provider>
  );
}
