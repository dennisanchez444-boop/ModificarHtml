cuentas = [
    { numeroCuenta: "02234567", cedula: "1714616123", nombre: "Juan", apellido: "Perez", saldo: 0.0 },
    { numeroCuenta: "02345211", cedula: "1281238233", nombre: "Felipe", apellido: "Caicedo", saldo: 0.0 }
]

cargar = function () {
    mostrarComponente("divTransacciones");
    ocultarComponente("divCuentas");
    ocultarComponente("divMovimientos");
    deshabilitarComponente("txtDepositar");
    deshabilitarComponente("txtRetirar");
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

ejecutarBusqueda = function () {
    //toma el numero de cuenta de la caja de texto
    let numeroCuenta = recuperarTexto("txtNumeroDeCuenta");
    //invoca a buscarCuenta y guarda el resultado en una variable
    let cuentaEncontrada = buscarCuenta(numeroCuenta);
    //Si el resultado es diferente de null, muestra en pantalla, caso contrario muestra un alert
    if (cuentaEncontrada !== null) {
        mostrarTexto("txtValor", cuentaEncontrada.nombre + " " + cuentaEncontrada.apellido);
        habilitarComponente("txtDepositar");
        habilitarComponente("txtRetirar");
    } else {
        alert("CUENTA NO ENCONTRADA");
    }
}

depositar = function (numeroCuenta, monto) {
    let cuentaAfectada;
    //invoca a buscarCuenta, guarda el resultado en la variable cuentaAfectada;
    cuentaAfectada = buscarCuenta(numeroCuenta);
    //Al saldo actual de la cuenta afectada, le suma el monto que recibe como parámetro
    if (cuentaAfectada !== null) {
        cuentaAfectada.saldo += monto; // suma el monto al saldo actual
        return cuentaAfectada.saldo;
    } else {
        alert(" No se encontró la cuenta para depositar");
    }
}

ejecutarDeposito = function () {
    //Toma el numero de cuenta ingresado en la caja de texto
    let numeroCuenta = recuperarTexto("txtNumeroDeCuenta");
    //Toma el monto ingresado en la caja de texto
    let monto = recuperarFloat("txtValores");
    //invoca a depositar
    let nuevoSaldo = depositar(numeroCuenta, monto);
    //Muestra un mensaje TRANSACCION EXITOSA
    mostrarTexto("txtResp", "TRANSACCION EXITOSA");
    //Muestra en pantalla el nuevo saldo de la cuenta
    mostrarTexto("txtValor", nuevoSaldo);
}

retirar = function (numeroCuenta, monto) {
    let cuentaAfectada;
    //invoca a buscarCuenta, guarda el resultado en la variable cuentaAfectada;
    cuentaAfectada = buscarCuenta(numeroCuenta);
    //Valida si la cuenta tiene el saldo suficiente para retirar el monto
    //Si el saldo es suficiente,al saldo actual de la cuenta afectada, le resta el monto que recibe como parámetro
    //Si el saldo no es suficiente, muestra un alert SALDO INSUFICIENTE
    //Si logra retirar muestra un mensaje TRANSACCION EXITOSA y muestra en pantalla el nuevo saldo de la cuenta
    if (cuentaAfectada !== null) {
        if (cuentaAfectada.saldo >= monto) {
            let nuevoSaldo = cuentaAfectada.saldo = monto;
            mostrarTexto("txtResp", "TRANSACCIÓN EXITOSA");
            mostrarTexto("txtValor", nuevoSaldo);
        } else {
            alert("SALDO INSUFICIENTE");
        }
    }
}