let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let usuarioActual = null;

// MENU PRINCIPAL
function menuPrincipal(){

    let opcion = prompt(
        "=== BANCO MI PLATA ===\n" +
        "1. Iniciar Sesión\n" +
        "2. Registrarse\n" +
        "3. Salir\n" +
        "Elija una opción:"
    );

    switch(opcion){

        case "1":
            iniciarSesion();
        break;

        case "2":
            registrarUsuario();
        break;

        case "3":
            alert("Gracias por usar Mi Plata");
        break;

        default:
            alert("Opción inválida");
            menuPrincipal();
    }
}

// REGISTRAR USUARIO
function registrarUsuario(){

    let usuario = prompt("Ingrese usuario:");
    let clave = prompt("Ingrese clave:");
    let saldo = parseFloat(prompt("Ingrese saldo inicial:"));

    let nuevoUsuario = {
        usuario: usuario,
        clave: clave,
        saldo: saldo,
        movimientos: []
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Usuario registrado correctamente");

    menuPrincipal();
}

// INICIAR SESION (CORREGIDO)
function iniciarSesion(){

    if(usuarios.length === 0){
        alert("Primero debe registrarse un usuario.");
        menuPrincipal();
        return;
    }

    let usuario = prompt("Ingrese usuario:");
    let encontrado = usuarios.find(u => u.usuario === usuario);

    if(!encontrado){
        alert("Usuario no registrado. Debe registrarse primero.");
        menuPrincipal();
        return;
    }

    let intentos = 0;

    while(intentos < 3){

        let clave = prompt("Ingrese clave:");

        if(encontrado.clave === clave){
            usuarioActual = encontrado;
            alert("Bienvenido " + usuarioActual.usuario);
            menuBanco();
            return;
        }

        intentos++;
        alert("Clave incorrecta. Intento " + intentos);
    }

    alert("Cuenta bloqueada por 24 horas");
    menuPrincipal();
}

// MENU DEL BANCO
function menuBanco(){

    let opcion = prompt(
        "=== MENÚ BANCO ===\n" +
        "1. Retirar\n" +
        "2. Consultar saldo\n" +
        "3. Consignar\n" +
        "4. Ver movimientos\n" +
        "5. Salir"
    );

    switch(opcion){

        case "1":
            retirar();
        break;

        case "2":
            consultarSaldo();
        break;

        case "3":
            consignar();
        break;

        case "4":
            verMovimientos();
        break;

        case "5":
            usuarioActual = null;
            menuPrincipal();
        break;

        default:
            alert("Opción inválida");
            menuBanco();
    }
}

// RETIRAR
function retirar(){

    let monto = parseFloat(prompt("Ingrese monto a retirar:"));

    if(monto > usuarioActual.saldo){
        alert("Saldo insuficiente");
    }else{

        usuarioActual.saldo -= monto;

        usuarioActual.movimientos.push({
            tipo:"Retiro",
            valor:monto,
            saldo:usuarioActual.saldo,
            fecha:new Date().toLocaleString()
        });

        guardarDatos();

        alert("Retiro exitoso. Nuevo saldo: " + usuarioActual.saldo);
    }

    menuBanco();
}

// CONSIGNAR
function consignar(){

    let monto = parseFloat(prompt("Ingrese monto a consignar:"));

    if(monto <= 0){
        alert("Monto inválido");
    }else{

        usuarioActual.saldo += monto;

        usuarioActual.movimientos.push({
            tipo:"Consignación",
            valor:monto,
            saldo:usuarioActual.saldo,
            fecha:new Date().toLocaleString()
        });

        guardarDatos();

        alert("Consignación exitosa. Nuevo saldo: " + usuarioActual.saldo);
    }

    menuBanco();
}

// CONSULTAR SALDO
function consultarSaldo(){
    alert("Su saldo actual es: " + usuarioActual.saldo);
    menuBanco();
}

// VER MOVIMIENTOS
function verMovimientos(){

    let historial = "=== HISTORIAL ===\n";

    usuarioActual.movimientos.forEach(m => {
        historial += m.fecha + " | " + m.tipo + " | $" + m.valor + " | Saldo: $" + m.saldo + "\n";
    });

    alert(historial);

    menuBanco();
}

// GUARDAR DATOS
function guardarDatos(){
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// INICIAR SISTEMA
menuPrincipal();