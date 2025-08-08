//saludar
function saludar() {
    let miInput = document.getElementById("miInput");

    if (miInput.value === "") {
        alert("❌ Llene el campo");
    } else {
        document.getElementById("resultado").textContent = "Hola " + miInput.value;
    }
}


//sumar dos numeros
document.getElementById("botonSumar").addEventListener("click", function () {
    let num1 = document.getElementById("n1").value;
    let num2 = document.getElementById("n2").value;
    let resultado = document.getElementById("resultadoSuma");

    if (num1 === "" || num2 === "") {
        alert("❌ Llene todos los campos");
        resultado.style.background = "red";
    } else {
        let suma = parseFloat(num1) + parseFloat(num2);
        resultado.textContent = "✅ Resultado: " + suma;

    }
});







//calcular venta
document.getElementById('botonCompra').addEventListener("click", ()=>{
    let producto=document.getElementById('producto').value;
    let cantidad=parseInt(document.getElementById('cantidad').value);
    let precio=parseFloat(document.getElementById('precio').value);

    if(producto=="" || cantidad==""|| precio==""){
       alert("❌ Llene todos los campos");
    }
    else{
        if(cantidad<1){
            document.getElementById('cantidad').value=" ❌La cantidad no puede ser cero";
            document.getElementById('cantidad').style.background="red" 
        }
        else if(precio<1){
            document.getElementById('precio').value=" ❌el precio no puede ser cero";
            document.getElementById('precio').style.background="red" 
        }
        else{
            document.getElementById('resultado_Compra').value=(cantidad*precio).toLocaleString();
        }
    }
});