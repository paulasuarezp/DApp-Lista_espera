import { Container, CssBaseline, Paper, ThemeProvider } from "@mui/material";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import TabsNav from "./components/TabsNav";
import { ContractProvider } from "./contract/ContractContext";
import Admin from "./pages/Admin";
import Home from "./pages/Home";
import theme from "./theme";

export default function App() {
  return (
    <ContractProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Navbar />
          <TabsNav />

          <Container
            maxWidth="md"
            sx={{
              pb: 6,
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              minHeight: "calc(100vh - 80px)",
            }}
          >
            <Paper
              elevation={10}
              sx={{
                p: 5,
                width: "100%",
                mt: 4,
                borderRadius: 4,
                backgroundColor: "rgba(255,255,255,0.95)",
                border: "1px solid rgba(46, 204, 113, 0.2)",
                boxShadow: "0 0 30px rgba(46, 204, 113, 0.15)",
                backdropFilter: "blur(10px)",
                transition: "all 0.4s ease",
                "&:hover": {
                  boxShadow: "0 0 45px rgba(39, 174, 96, 0.25)",
                },
              }}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </Paper>
          </Container>
        </Router>
      </ThemeProvider>
    </ContractProvider>
  );
}
