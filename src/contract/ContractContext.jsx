import detectEthereumProvider from "@metamask/detect-provider";
import { Contract, ethers } from "ethers";
import { createContext, useContext, useEffect, useState } from "react";
import contractManifest from "./ListaEsperaContract.json";
import tokenManifest from "./TokenEspera.json";

const ContractContext = createContext();

const CONTRACT_ADDRESS = "0x2136F721AF4A5f401B9b093d98b660D2A86da5a2";
const TOKEN_ESPERA_ADDRESS = "0x10B5DB7C12dA6824bA2734b7044d901744d98a05";

export function ContractProvider({ children }) {
    const [contract, setContract] = useState(null);
    const [tokenEspera, setTokenEspera] = useState(null);
    const [user, setUser] = useState("");

    useEffect(() => {
        async function init() {
            try {
                let provider = await detectEthereumProvider();
                if (provider) {
                    console.log("Ethereum provider detected");
                    await provider.request({ method: "eth_requestAccounts" });

                    provider = new ethers.providers.Web3Provider(provider);
                    const signer = provider.getSigner();

                    setContract(new Contract(
                        CONTRACT_ADDRESS,
                        contractManifest.abi,
                        signer
                    ));

                    setTokenEspera(new Contract(
                        TOKEN_ESPERA_ADDRESS,
                        tokenManifest.abi,
                        signer
                    ));

                    const user = await signer.getAddress();
                    setUser(user);
                }
            } catch (error) {
                console.error("Error initializing contract:", error);
                alert("Error initializing contract");
            }
        }
        init();
    }, []);

    return (
        <ContractContext.Provider value={{ contract, user, tokenEspera }}>
            {children}
        </ContractContext.Provider>
    );
}

export const useContract = () => useContext(ContractContext);
