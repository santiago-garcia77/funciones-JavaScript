/*  crear flecha const nombre_funcion = () => {] */

const calcular = () => {

    //declarar variables
    let producto = document.getElementById("producto").value;
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let precio = parseFloat(document.getElementById("precio").value);

    //validaciones
    if(isNaN(cantidad) || isNaN(precio) || producto==""){
        alert("❌Llena todos los campos")
    }


    else{
        let subtotal = (cantidad * precio);
        let iva = subtotal * 0.19;
        let total = (subtotal + iva).toLocaleString();
        //tare

        document.getElementById("iva").value=iva.toLocaleString();
        document.getElementById("total").value=total;
    }
}
// Se usa Callback
document.getElementById("calcular").addEventListener("click", calcular);






// calcular edad
const edad = () => {
    //declarar variables
    let ano = parseInt(document.getElementById("ano").value);
    let anoActual = new Date().getFullYear();
    //validaciones
    if(isNaN(ano)) {
       alert("⚠️ llene todos los campos")
    }

    else {
        let edadActual = anoActual - ano;
        document.getElementById("actuales").innerText = ('edad:'+edadActual);
    }
};
//se usa callback
document.getElementById("edad").addEventListener("click", edad);

