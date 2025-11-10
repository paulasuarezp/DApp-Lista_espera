import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",
        background: {
            default: "#f4f8f5", // gris verdoso claro
            paper: "#ffffff",
        },
        primary: { main: "#2ecc71" }, // verde brillante
        secondary: { main: "#27ae60" }, // verde más oscuro
        text: {
            primary: "#1a1a1a",
            secondary: "#4b5563",
        },
        success: { main: "#2ecc71" },
        info: { main: "#59c1dbff" },
        error: { main: "#e74c3c" },
    },
    typography: {
        fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
        h4: { fontWeight: 700 },
        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    background: "#fff",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                },
            },
        },
    },
});

export default theme;
