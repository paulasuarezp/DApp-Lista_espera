import { Box, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

export default function TabsNav() {
    const location = useLocation();
    const current = location.pathname;

    const links = [
        { path: "/", label: "Home" },
        { path: "/admin", label: "Admin" },
    ];

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                gap: 2,
                mt: 3,
                mb: 4,
            }}
        >
            {links.map(({ path, label }) => {
                const active = current === path;
                return (
                    <Button
                        key={path}
                        component={Link}
                        to={path}
                        sx={{
                            background: active
                                ? "linear-gradient(135deg, #2ecc71, #27ae60)"
                                : "rgba(255,255,255,0.8)",
                            color: active ? "#fff" : "#1a1a1a",
                            border: active
                                ? "1px solid transparent"
                                : "1px solid rgba(46,204,113,0.3)",
                            borderRadius: "10px",
                            px: 3,
                            py: 1,
                            fontWeight: 600,
                            boxShadow: active
                                ? "0 0 12px rgba(46,204,113,0.3)"
                                : "0 2px 6px rgba(0,0,0,0.05)",
                            transition: "all 0.3s ease",
                            "&:hover": {
                                background: active
                                    ? "linear-gradient(135deg, #27ae60, #2ecc71)"
                                    : "rgba(46,204,113,0.12)",
                                borderColor: "rgba(46,204,113,0.5)",
                                boxShadow: "0 4px 12px rgba(46,204,113,0.2)",
                            },
                        }}
                    >
                        {label}
                    </Button>
                );
            })}
        </Box>
    );
}
