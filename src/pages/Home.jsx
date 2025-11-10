import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { decodeError } from "@ubiquity-os/ethers-decode-error";
import { ethers } from "ethers";
import { useState } from "react";
import Message from "../components/Message";
import { useContract } from "../contract/ContractContext";

export default function Home() {
    const { contract, user, tokenEspera } = useContract();
    const [loading, setLoading] = useState(false);
    const [balance, setBalance] = useState(null);
    const [posicion, setPosicion] = useState(null);

    const [message, setMessage] = useState({ open: false, type: "info", text: "" });

    const handleClose = () => setMessage({ ...message, open: false });

    async function getTokenEsperaBalance() {
        try {
            setLoading(true);
            if (!tokenEspera || !user) {
                setMessage({ open: true, type: "error", text: "Contrato o usuario no disponible." });
                return;
            }
            const balanceBN = await tokenEspera.balanceOf(user);
            const formatted = parseFloat(ethers.utils.formatEther(balanceBN)).toFixed(1);
            setBalance(formatted);

        } catch (err) {
            console.error(decodeError(err).error);
            setMessage({ open: true, type: "error", text: "Error al consultar el saldo." });
        } finally {
            setLoading(false);
        }
    }

    async function buyTokenEspera() {
        try {
            setMessage({ open: true, type: "info", text: "Comprando tokens de espera..." });
            setLoading(true);
            const cantidad = ethers.utils.parseEther("0.01");
            const tx = await contract.comprarToken({ value: cantidad });
            await tx.wait();
            await getTokenEsperaBalance();
            setMessage({ open: true, type: "success", text: "Tokens de espera comprados correctamente." });
        } catch (err) {
            console.error(decodeError(err).error);
            setMessage({ open: true, type: "error", text: "Error al comprar tokens de espera." });
        } finally {
            setLoading(false);
        }
    }


    async function getPosicionListaEspera() {
        try {
            setLoading(true);

            const posicionLista = await contract.obtenerPosicion();
            setPosicion(posicionLista.toNumber());
        }
        catch (err) {
            console.error(decodeError(err).error);
            setMessage({ open: true, type: "error", text: "Error al consultar la posición en la lista de espera." });
        }
        finally {
            setLoading(false);
        }
    }

    async function registrarseEnLista() {
        try {
            setLoading(true);
            const tx = await contract.registrarseEnLista();
            await tx.wait();
            setMessage({ open: true, type: "success", text: "Te has registrado en la lista de espera." });
            await getPosicionListaEspera();
            await getTokenEsperaBalance();
        } catch (err) {
            console.error(decodeError(err).error);
            setMessage({ open: true, type: "error", text: "Error al registrarse en la lista de espera." });
        } finally {
            setLoading(false);
        }
    }

    async function renunciarListaEspera() {
        try {
            setLoading(true);
            const tx = await contract.renunciar();
            await tx.wait();
            setMessage({ open: true, type: "success", text: "Has renunciado y salido de la lista de espera." });
            setPosicion(0);
            await getTokenEsperaBalance();
        }
        catch (err) {
            console.error(decodeError(err).error);
            setMessage({ open: true, type: "error", text: "Error al renunciar a la lista de espera." });
        }
        finally {
            setLoading(false);
        }
    }

    const buttonStyle = {
        py: 1.4,
        fontWeight: 600,
        background: "linear-gradient(135deg, #2ecc71, #27ae60)",
        color: "#fff",
        boxShadow: "0 4px 10px rgba(46, 204, 113, 0.3)",
        borderRadius: 2,
        transition: "all 0.3s ease",
        "&:hover": {
            background: "linear-gradient(135deg, #27ae60, #2ecc71)",
            transform: "translateY(-2px)",
            boxShadow: "0 6px 16px rgba(39, 174, 96, 0.4)",
        },
    };

    return (
        <Box sx={{ textAlign: "center" }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ fontWeight: 700, color: "primary.main" }}
            >
                Lista de Espera
            </Typography>

            <Typography
                variant="body1"
                sx={{ color: "text.secondary", mb: 4 }}
            >
                Consulta tu saldo, adquiere tokens o gestiona tu inscripción.
            </Typography>

            <Paper
                elevation={0}
                sx={{
                    mb: 4,
                    p: 2,
                    display: "inline-block",
                    minWidth: 280,
                    backgroundColor: "rgba(46,204,113,0.08)",
                    border: "1px solid rgba(46,204,113,0.3)",
                    borderRadius: 2,
                }}
            >
                <Typography
                    variant="subtitle2"
                    sx={{ color: "text.secondary", fontWeight: 500 }}
                >
                    Saldo de Token Espera
                </Typography>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        color: balance !== null ? "primary.main" : "text.disabled",
                        mt: 0.5,
                    }}
                >
                    {balance !== null ? `${balance} TESP` : "—"}
                </Typography>
            </Paper>

            <Paper
                elevation={0}
                sx={{
                    mb: 4,
                    ml: 2,
                    p: 2,
                    display: "inline-block",
                    minWidth: 280,
                    backgroundColor: "rgba(46,204,113,0.08)",
                    border: "1px solid rgba(46,204,113,0.3)",
                    borderRadius: 2,
                }}
            >
                <Typography
                    variant="subtitle2"
                    sx={{ color: "text.secondary", fontWeight: 500 }}
                >
                    Posición en la lista de espera
                </Typography>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        color: posicion !== null ? "primary.main" : "text.disabled",
                        mt: 0.5,
                    }}
                >
                    {posicion === 0 ? "No estás en la lista" : posicion !== null ? `${posicion}` : "—"}
                </Typography>

            </Paper>

            <Stack spacing={2.5}>
                <Button
                    variant="contained"
                    fullWidth
                    onClick={getTokenEsperaBalance}
                    disabled={loading}
                    sx={buttonStyle}
                >
                    Consultar saldo
                </Button>

                <Button
                    variant="contained"
                    fullWidth
                    onClick={buyTokenEspera}
                    disabled={loading}
                    sx={buttonStyle}
                >
                    Comprar token de espera
                </Button>

                <Button
                    variant="contained"
                    fullWidth
                    onClick={registrarseEnLista}
                    disabled={loading}
                    sx={buttonStyle}
                >
                    Apuntarme a la lista de espera
                </Button>

                <Button
                    variant="contained"
                    fullWidth
                    onClick={getPosicionListaEspera}
                    disabled={loading}
                    sx={buttonStyle}
                >
                    Consultar posición en la lista de espera
                </Button>

                <Button
                    variant="contained"
                    fullWidth
                    onClick={renunciarListaEspera}
                    disabled={loading}
                    sx={buttonStyle}
                >
                    Renunciar y salir de la lista
                </Button>
            </Stack>

            <Message open={message.open} type={message.type} text={message.text} onClose={handleClose} />
        </Box>
    );
}
