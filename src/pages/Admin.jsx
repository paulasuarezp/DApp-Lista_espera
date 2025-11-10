import { Box, Button, Typography } from "@mui/material";
import { decodeError } from "@ubiquity-os/ethers-decode-error";
import { useState } from "react";
import Message from "../components/Message";
import { useContract } from "../contract/ContractContext";

export default function Admin() {
    const { contract } = useContract();
    const [message, setMessage] = useState({ open: false, type: "info", text: "" });
    const [loading, setLoading] = useState(false);

    const handleClose = () => setMessage({ ...message, open: false });

    async function adminSacarPrimero() {
        try {
            setLoading(true);
            const tx = await contract.adminSacarPrimero();
            await tx.wait();
            setMessage({
                open: true,
                type: "success",
                text: "Se ha sacado al primer usuario de la lista de espera.",
            });
        } catch (err) {
            const decoded = await decodeError(err);
            setMessage({ open: true, type: "error", text: decoded.error });
        } finally {
            setLoading(false);
        }
    }

    async function withdrawBalance() {
        try {
            const tx = await contract.withdraw();
            await tx.wait();
            setMessage({
                open: true,
                type: "success",
                text: "Balance del contrato retirado correctamente.",
            });
        } catch (err) {
            const decoded = await decodeError(err);
            setMessage({ open: true, type: "error", text: decoded.error });
        }
    }

    const buttonStyle = {
        py: 1.3,
        fontWeight: 600,
        background: "linear-gradient(135deg, #2ecc71, #27ae60)",
        color: "#fff",
        borderRadius: 2,
        boxShadow: "0 4px 10px rgba(46,204,113,0.3)",
        transition: "all 0.3s ease",
        "&:hover": {
            background: "linear-gradient(135deg, #27ae60, #2ecc71)",
            transform: "translateY(-2px)",
            boxShadow: "0 6px 16px rgba(39,174,96,0.4)",
        },
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                minHeight: "65vh",
            }}
        >
            <Typography
                variant="h4"
                gutterBottom
                sx={{
                    fontWeight: 700,
                    color: "primary.main",
                    textAlign: "center",
                    mb: 4,
                }}
            >
                Panel del Administrador
            </Typography>


            <Button
                variant="contained"
                fullWidth
                onClick={adminSacarPrimero}
                sx={{ ...buttonStyle, mt: 3 }}
            >
                Extraer primer usuario de la lista
            </Button>

            <Button
                variant="contained"
                fullWidth
                onClick={withdrawBalance}
                sx={{ ...buttonStyle, mt: 3 }}
            >
                Retirar balance del contrato
            </Button>


            <Message
                open={message.open}
                type={message.type}
                text={message.text}
                onClose={handleClose}
            />
        </Box>
    );
}
