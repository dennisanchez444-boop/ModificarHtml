cuentas = [
    { numeroCuenta: "02234567", cedula: "1714616123", nombre: "Juan", apellido: "Perez", saldo: 0.0 },
    { numeroCuenta: "02345211", cedula: "1281238233", nombre: "Felipe", apellido: "Caicedo", saldo: 0.0 }
]

cargar = function () {
    mostrarComponente("divCuentas");
    ocultarComponente("divMovimientos");
    ocultarComponente("divTransacciones");

}

mostrarCuentas = function () {
    /*
        Muestra en pantalla una tabla con la información de todas las cuentas del arreglo.
        Columnas: NUMERO CUENTA, NOMBRE, SALDO
        En la columna NOMBRE concatenar el nombre y el apellido
    */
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

/*
    Busca la cuenta en el arreglo en función del número de cuenta,
    si existe retorna el objeto cuenta, caso contrario retorna null. 
*/
buscarCuenta = function (numeroCuenta) {
    for (let i = 0; i < cuentas.length; i++) {
        if (cuentas[i].numeroCuenta === numeroCuenta) {
            return cuentas[i];
        }
    }
    return null;
}

/*
    Agrega una cuenta al arreglo, solamente si no existe otra cuenta con el mismo numero.
    No retorna nada
*/
agregarCuenta = function (cuenta) {
    //Si ya existe mostrar un alert CUENTA EXISTENTE
    //Si se agrega, mostrar un alert CUENTA AGREGADA
    let cuentaExistente = buscarCuenta(cuenta.numeroCuenta);
    if (cuentaExistente !== null) {
        alert("CUENTA EXISTENTE");
    } else {
        cuentas.push(cuenta);
        alert("CUENTA AGREGADA");
    }
}

agregar = function () {
    //Toma los valores de las cajas de texto, sin validaciones
    let numeroCuenta = recuperarInt("txtNumerodeCuenta");
    let nombre = recuperarTexto("txtNombre");
    let saldo = recuperarFloat("txtSaldo");
    //Crea un objeto cuenta y agrega los atributos con los valores de las cajas respectivas
    cuenta = {
        numeroCuenta: numeroCuenta,
        nombre: nombre,
        saldo: saldo
    };
    //Invoca a agregarCuenta
    agregarCuenta(cuenta);
    //Invoca a mostrarCuentas
    mostrarCuentas();
}
