import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Navbar() {
    return (
        <AppBar
            position="static"
            sx={{
                background: "rgba(255,255,255,0.8)",
                backdropFilter: "blur(10px)",
                borderBottom: "1px solid rgba(46,204,113,0.25)",
                boxShadow: "0 4px 20px rgba(46,204,113,0.1)",
                color: "text.primary",
            }}
        >
            <Toolbar sx={{ justifyContent: "center", py: 1 }}>
                <Typography
                    variant="h5"
                    sx={{
                        background: "linear-gradient(90deg, #27ae60, #2ecc71)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        fontWeight: 700,
                        letterSpacing: 0.5,
                    }}
                >
                    Lista de Espera DApp
                </Typography>
            </Toolbar>
        </AppBar>
    );
}
