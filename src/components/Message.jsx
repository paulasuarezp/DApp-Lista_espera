import { Alert, Snackbar } from "@mui/material";


export default function Message({ open, type = "info", text, onClose }) {

    const colorStyles = {
        success: {
            background: "linear-gradient(135deg, #2ecc71, #27ae60)",
            color: "#fff",
        },
        error: {
            background: "linear-gradient(135deg, #e74c3c, #c0392b)",
            color: "#fff",
        },
        warning: {
            background: "linear-gradient(135deg, #f1c40f, #f39c12)",
            color: "#fff",
        },
        info: {
            background: "linear-gradient(135deg, #56ccf2, #2f80ed)",
            color: "#fff",
        },
    };

    return (
        <Snackbar
            open={open}
            autoHideDuration={4000}
            onClose={onClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
            <Alert
                onClose={onClose}
                severity={type}
                variant="filled"
                sx={{
                    width: "100%",
                    borderRadius: 2,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    fontWeight: 500,
                    ...colorStyles[type],
                }}
            >
                {text}
            </Alert>
        </Snackbar>
    );
}
