function saludar(){
    let texto = document.getElementById("miInput").value;

    if (texto== ""){
        document.getElementById("resultado").innerText = "Por favor ingresa un texto";
        document.getElementById("miInput").style.backgroundColor = "red"
    }
    else{
        document.getElementById("resultado").innerText = texto; 
        document.getElementById("miInput").value= ""
        document.getElementById("boton").style.backgroundColor = "#0000FF";
        document.getElementById("boton").innerHTML = "✅Funciono"
    }
}



function calcular(){
    let numero1=parseInt(document.getElementById("n1").value);
    let numero2=parseInt(document.getElementById("n2").value);

    let operacion=document.getElementById("operacion").value;

    if(operacion== "sumar"){
        document.getElementById("resultadoCalculadora").innerText = numero1+numero2;
    }
    else if(operacion== "restar"){
        document.getElementById("resultadoCalculadora").innerText = numero1-numero2;
    }
    else if(operacion== "multiplicar"){
        document.getElementById("resultadoCalculadora").innerText = numero1*numero2;
    }
    else if(operacion== "dividir"){
        if(numero2 == 0){
            document.getElementById("resultadoCalculadora").innerText = "❌ No se puede dividir por cero";
        }
        else{
            document.getElementById("resultadoCalculadora").innerText = numero1/numero2;
        }

    }
    else{
        document.getElementById("resultadoCalculadora").innerText = "❌ Operación Invalida";
    }
}
