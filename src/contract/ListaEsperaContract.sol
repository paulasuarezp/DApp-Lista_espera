// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.10;

import "./TokenEspera.sol";

contract ListaEsperaContract {
    TokenEspera public immutable token;
    address payable public admin  = payable(0x9E9A5be3c9Bfc5E1E84e323705Da845c9F5A8E8C);

    uint256 private constant COSTE_COMPRA = 0.01 ether; // 0.01 tBNB
    uint256 private constant BLOQUEO_REGISTRO = 1 * 10**18; // 1 TokenEspera
    uint256 private constant REEMBOLSO_RENUNCIA = 0.5 * 10**18; // 0.5 TokenEspera

    uint256 public posicion = 0;
    mapping(address => uint256) public usuarioToPosicion;
    mapping(uint256 => address) public posicionToUsuario; 
    mapping(address => uint256) public cantidadBloqueada;

    // Eventos 
    event TokenComprado(address indexed comprador, uint256 pagadoWei, uint256 cantidadBase, uint256 bonus);
    event UsuarioRegistrado(address indexed usuario, uint256 posicion);
    event UsuarioRetiradoPorAdmin(address indexed usuario);
    event RenunciaUsuario(address indexed usuario, uint256 reembolso);

    modifier onlyAdmin() {
        require(msg.sender == admin, "No autorizado");
        _;
    }

    constructor(TokenEspera _token) {
        token = _token;
    }

    function passAdmin(address _newAdmin) external onlyAdmin {
        require(_newAdmin != address(0), "Admin invalido");
        admin = payable(_newAdmin);
    }


    /**
     * Calcula el bonus de tokens basado en el balance actual del usuario.
     * Si el usuario tiene al menos 1 TokenEspera, recibe 1 token extra como bonus.
     * @param usuario que compra el token
     */
    function calcularBonus(address usuario) internal view returns (uint256) {
        uint256 balance = token.balanceOf(usuario);
        uint256 bonus = balance / 10**18; // 1 extra por cada TokenEspera que posee
        return bonus;
    }


    /**
     * Compra un TokenEspera.
     * Si el usuario ya tiene TokenEspera, recibe bonus adicional.
     */
    function comprarToken() external payable {
        require(msg.value == COSTE_COMPRA, "Se deben enviar 0.01 tBNB");

        uint256 bonus = calcularBonus(msg.sender);

        uint256 cantidadBase = 1 * 10**18;
        uint256 total = cantidadBase + (bonus * 10**18);

        token.mint(msg.sender, total);

        emit TokenComprado(msg.sender, msg.value, cantidadBase, bonus);
    }

    /**
     * Retira los tBNB acumulados por compras.
     */
    function withdraw() external onlyAdmin {
        (bool ok, ) = admin.call{value: address(this).balance}("");
        require(ok, "No se pudo retirar el balance");
    }


    /**
     * Registra al usuario en la lista de espera, bloqueando 1 TokenEspera.
     */
    function registrarseEnLista() external {
        require(usuarioToPosicion[msg.sender] == 0, "Ya estas registrada");
        require(token.balanceOf(msg.sender) >= BLOQUEO_REGISTRO, "Balance insuficiente");

        bool ok = token.transferFrom(msg.sender, address(this), BLOQUEO_REGISTRO);
        require(ok, "transferFrom fallo");

        posicion += 1;
        usuarioToPosicion[msg.sender] = posicion;
        posicionToUsuario[posicion] = msg.sender;
        cantidadBloqueada[msg.sender] = BLOQUEO_REGISTRO;

        emit UsuarioRegistrado(msg.sender, posicion);
    }


    /**
     * Saca al primer usuario de la lista y le devuelve el TokenEspera bloqueado.
     */
    function adminSacarPrimero() external onlyAdmin {
        address usuario = posicionToUsuario[1];
        require(usuario != address(0), "El usuario no esta en la lista");

        uint256 bloqueado = cantidadBloqueada[usuario];
        require(bloqueado > 0, "No hay tokens bloqueados");

        bool ok = token.transfer(usuario, bloqueado);
        require(ok, "No se pudo retirar el balance");

        delete usuarioToPosicion[usuario];
        delete cantidadBloqueada[usuario];
        delete posicionToUsuario[1];

        // Reorganizar la lista
        for (uint256 i = 2; i <= posicion; i++) {
            posicionToUsuario[i - 1] = posicionToUsuario[i];
            if (posicionToUsuario[i] != address(0)) {
                usuarioToPosicion[posicionToUsuario[i]] = i - 1;
            }
        }
        delete posicionToUsuario[posicion];
        posicion -= 1;

        emit UsuarioRetiradoPorAdmin(usuario);
    }

    /**
     * Renuncia voluntaria a la lista.
     * El usuario recibe un reembolso parcial del TokenEspera bloqueado.
     */
    function renunciar() external {
        uint256 posUsuario = usuarioToPosicion[msg.sender]; 
        require(posUsuario != 0, "No estas en la lista");

        bool ok = token.transfer(msg.sender, REEMBOLSO_RENUNCIA);
        require(ok, "Ha ocurrido un error en el reembolso");

        delete usuarioToPosicion[msg.sender];
        delete cantidadBloqueada[msg.sender];
        delete posicionToUsuario[posUsuario];

        // Reorganizar la lista
        for (uint256 i = posUsuario + 1; i <= posicion; i++) {
            posicionToUsuario[i - 1] = posicionToUsuario[i];
            if (posicionToUsuario[i] != address(0)) {
                usuarioToPosicion[posicionToUsuario[i]] = i - 1;
            }
        }
        delete posicionToUsuario[posicion];
        posicion -= 1;

        emit RenunciaUsuario(msg.sender, REEMBOLSO_RENUNCIA);
    }

    /**
     * Obtiene la posición del usuario en la lista de espera.
     */
    function obtenerPosicion() external view returns (uint256) {
        return usuarioToPosicion[msg.sender];
    }
    /**
     * Obtiene la lista completa de usuarios en espera.
     */
    function obtenerListaEspera() external view returns (address[] memory) {
        address[] memory lista = new address[](posicion);
        for (uint256 i = 1; i <= posicion; i++) {
            lista[i - 1] = posicionToUsuario[i];
        }
        return lista;
    }
}
