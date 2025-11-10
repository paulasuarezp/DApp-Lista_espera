# DApp Lista de Espera

Este proyecto está compuesto por dos partes principales que trabajan conjuntamente para gestionar una **lista de espera descentralizada** mediante tecnología blockchain.



## 📄 1. Contrato Inteligente

- **Lenguaje:** Solidity  
- **Ubicación:** `src/contract`  

El sistema incluye dos contratos principales:

- **`TokenEspera.sol`** → define el token ERC-20 utilizado dentro de la DApp.  
- **`ListaEsperaContract.sol`** → implementa la lógica de la lista de espera, permitiendo registrar, eliminar y administrar usuarios.




## 💻 2. Aplicación Web (DApp)

- **Ubicación:** raíz del proyecto (`src/`)  
- **Framework:** React  
- **Integración Web3:** `ethers.js`  

La interfaz permite a los usuarios:

- Consultar su saldo de **tokens de espera (TESP)**.  
- Comprar tokens directamente desde la aplicación.  
- Apuntarse o salir de la lista de espera.  
- Los administradores pueden extraer usuarios o retirar el balance del contrato.

La aplicación gestiona la conexión con el contrato a través de un contexto global (`ContractContext`), que centraliza el acceso al contrato inteligente y a la cuenta conectada del usuario.



