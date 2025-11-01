let cuentas = [
    { numeroCuenta: "02234567", cedula: "1714616123", nombre: "Juan", apellido: "Perez", saldo: 0.0 },
    { numeroCuenta: "02345211", cedula: "1281238233", nombre: "Felipe", apellido: "Caicedo", saldo: 0.0 }
];

movimientos = [
    { numeroCuenta: "02234567", monto: 10.24, tipo: "D" },
    { numeroCuenta: "02345211", monto: 45.90, tipo: "D" },
    { numeroCuenta: "02234567", monto: 65.23, tipo: "C" },
    { numeroCuenta: "02345211", monto: 65.23, tipo: "C" },
    { numeroCuenta: "02345211", monto: 12.0, tipo: "D" },
]

let = cuenta;

// ===============================
// FUNCIONES PRINCIPALES
// ===============================

cargar = function () {
    mostrarComponente("divCuentas");
    ocultarComponente("divMovimientos");
    ocultarComponente("divTransacciones");
    mostrarCuentas();
};

transaccion = function () {
    mostrarComponente("divTransacciones");
    ocultarComponente("divCuentas");
    ocultarComponente("divMovimientos");
    deshabilitarComponente("txtDepositar");
    deshabilitarComponente("txtRetirar");
}

movimiento = function () {
    mostrarComponente("divMovimientos");
    ocultarComponente("divCuentas");
    ocultarComponente("divTransacciones");

}

// ===============================
// CUENTAS
// ===============================

mostrarCuentas = function () {
    let cmpTabla = document.getElementById("tablaCuentas");
    let contenidoTabla = "<table><tr>" +
        "<th>NUMERO DE CUENTA</th>" +
        "<th>NOMBRE</th>" +
        "<th>SALDO</th>" +
        "</tr>";;
    let elementos;
    for (let i = 0; i < cuentas.length; i++) {
        elementos = cuentas[i];
        contenidoTabla +=
            "<tr><td>" + elementos.numeroCuenta + "</td>"
            + "<td>" + elementos.nombre + " " + elementos.apellido + "</td>"
            + "<td>" + elementos.saldo + "</td>"
            + "</tr>"
    }
    contenidoTabla += "</table>"
    cmpTabla.innerHTML = contenidoTabla;
}

buscarCuenta = function (numeroCuenta) {
    for (let i = 0; i < cuentas.length; i++) {
        if (cuentas[i].numeroCuenta === numeroCuenta) {
            return cuentas[i];
        }
    }
    return null;
}

agregarCuenta = function (cuenta) {
    let cuentaExistente = buscarCuenta(cuenta.numeroCuenta);
    if (cuentaExistente !== null) {
        alert("CUENTA EXISTENTE");
    } else {
        cuentas.push(cuenta);
        alert("CUENTA AGREGADA");
    }
}

agregar = function () {
    let numeroCuenta = recuperarInt("txtNumerodeCuenta");
    let nombre = recuperarTexto("txtNombre");
    let saldo = recuperarFloat("txtSaldo");
    cuenta = {
        numeroCuenta: numeroCuenta,
        nombre: nombre,
        saldo: saldo
    };
    agregarCuenta(cuenta);
    mostrarCuentas();
}

// ===============================
// TRANSACCIONES
// ===============================

depositar = function (numeroCuenta, monto) {
    let cuentaAfectada = buscarCuenta(numeroCuenta);
    if (cuentaAfectada !== null) {
        cuentaAfectada.saldo += monto;
        return cuentaAfectada.saldo;
    } else {
        alert("NO SE ENCONTRÓ LA CUENTA PARA DEPOSITAR");
    }
}

// --- Ejecutar depósito ---
ejecutarDeposito = function () {
    let numeroCuenta = recuperarTexto("txtNumeroDeCuenta");
    let monto = recuperarFloat("txtValores");
    let nuevoSaldo = depositar(numeroCuenta, monto);
    if (nuevoSaldo !== undefined) {
        mostrarTexto("txtResp", "TRANSACCIÓN EXITOSA");
        mostrarTexto("txtValor", nuevoSaldo);
    }
}

// --- Retirar dinero ---
retirar = function (numeroCuenta, monto) {
    let cuentaAfectada = buscarCuenta(numeroCuenta);
    if (cuentaAfectada !== null) {
        if (cuentaAfectada.saldo >= monto) {
            cuentaAfectada.saldo -= monto;
            mostrarTexto("txtResp", "TRANSACCIÓN EXITOSA");
            mostrarTexto("txtValor", cuentaAfectada.saldo);
        } else {
            alert("SALDO INSUFICIENTE");
        }
    } else {
        alert("CUENTA NO ENCONTRADA PARA RETIRO");
    }
}

// --- Ejecutar retiro ---
ejecutarRetiro = function () {
    let numeroCuenta = recuperarTexto("txtNumeroDeCuenta");
    let monto = recuperarFloat("txtValores");
    let nuevoSaldo = retirar(numeroCuenta, monto);
    if (nuevoSaldo !== undefined) {
        mostrarTexto("txtResp", "TRANSACCIÓN EXITOSA");
        mostrarTexto("txtValor", nuevoSaldo);
    }
}

// ===============================
// MOVIMIENTOS
// ===============================

filtrarMovimientos = function (numeroCuenta) {
    let movimientosCuenta = [];
    for (let i = 0; i < movimientos.length; i++) {
        if (movimientos[i].numeroCuenta === numeroCuenta) {
            movimientosCuenta.push(movimientos[i]);
        }
    }
    mostrarMovimientos(movimientosCuenta);
};

mostrarMovimientos = function (misMovimientos) {
    let cmpTabla = document.getElementById("tablaMovimientos");
    let contenido = `
        <table border="1">
            <tr>
                <th>NUMERO CUENTA</th>
                <th>MONTO</th>
                <th>TIPO</th>
            </tr>
    `;

    for (let i = 0; i < misMovimientos.length; i++) {
        let mov = misMovimientos[i];
        let monto = mov.tipo === "D" ? mov.monto * -1 : mov.monto;
        contenido += `
            <tr>
                <td>${mov.numeroCuenta}</td>
                <td>${monto}</td>
                <td>${mov.tipo}</td>
            </tr>
        `;
    }
    contenido += "</table>";
    cmpTabla.innerHTML = contenido;
};
