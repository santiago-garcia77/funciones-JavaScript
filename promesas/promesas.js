// funcion que verica si el nombre ingresado es valido usando una promesa
const verificarNombre = (nombre) => {

    //retorna una nueva promesa que puede ser exito o error) 
    return new Promise((exito, error) => {

    //simula un proceso que tarda 2 segundos (200 milisegundos)
    setTimeout(() => {
        // si el nombre no nesta vacio (luego de quitar espacios con trim)
        if (nombre.trim() !== "") {
            // se resuelve la promesa con un mensaje de exito
            exito("✅ Nombre valido: " + nombre);
    }

    else{
      // si esta vacio, se rechaza la promesa con un mensaje de error
      error("❌ El nombre no puede estar vacio")
    }
  }, 2000);   //tiempo de espera de 2 segundos
});
}



// funcion que se ejecuta cuando el usuario hace click en el boton "validar" 
const validarNombre = () => {

    // captura el valor del input con id "nombre"
    const nombreIngresado = document.getElementById("nombre").value;

    // muetra mesaje de que esta validando el nombre
    document.getElementById("mensaje").innerText = "Validando nombre...";

    //Lama a la funcion que retorna una promesa
    verificarNombre(nombreIngresado)

        // si la promesa se resuelve correctamente (nombre valido)
        .then((mensaje) => {
            document.getElementById("mensaje").innerText = mensaje;
        })

    //si la promesa es rechazada (nombre vacio)
        .catch(error => {
            document.getElementById("mensaje").innerText = error;
        });
}


// ------------------------------- Funcion de suma con promesa-----------------------

// funcion que se llama a l hacer click en el boton de "sumar"
// captura los valores de los inputs, los valida y llama a una promesa
function  sumar() {
    const n1 = parseFloat(document.getElementById("n1").value);  // convertir el primer valor a un numero decimal
    const n2 = parseFloat(document.getElementById("n2").value);  // convertir el segundo valor a un numero decimal
    const resultado = document.getElementById("resultadoSuma");  // elemento donde se mostrara el resultado

    resultado.innerText = "Calculando...";  // mensaje provisional mientras se resuleve la promesa

    // llamamos la promesa con los dos valores
    sumarConPromesa(n1, n2)
        .then(suma => {
            // si la promesa se resuleve correctamente
            resultado.innerText = `Resultado: ${suma}`;
        })
        .catch(error => {
            // si la promesa se rechaza por error
            resultado.innerText = error;
        });
}


function verificarMayorEdar(edad) {
    return new Promise((resolve, reject) => {
        // simular retardo de 1.5 segundos
        setTimeout(() => {
            if (isNaN(edad) || edad <= 0) {
                reject("❌ Por favor ingresa una edad valida");
            } 
            
            else if (edad >= 18) {
                resolve("✅ Eres mayor de edad");
            } 
            
            else {
                resolve("⚠️ Eres menor de edad");
            }
        }, 1500);
    });
}


document.getElementById("btnVerificar").addEventListener("click", () => {
    const edad = parseInt(document.getElementById("edadInput").value);
    const resultado = document.getElementById("resultadoEdad");

    resultado.textContent= "Verificando edad...";   
    resultado.style.color = "#333";   // color provisional mientras se verifica la edad

    verificarMayorEdar(edad)
        .then(mensaje => {
            resultado.textContent = mensaje;  // Muestra el mensaje de resultado
            resultado.style.color = "black";  // Cambia el color del texto a negro si es mayor de edad
        })
        .catch(error => {
            resultado.textContent = error;   // Muestra el mensaje de error
            resultado.style.color = "red";   // Cambia el color del texto a rojo si hay un error
        });
});


// funcion que retorna una promesa para realizar la suma de dos numeros
// simula un proceso asincrronico con un delay de 1 segundo
const sumarConPromesa = (a, b) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // validacion: si alguno de los valores no es numero, rechazamos la promesa
            if (isNaN(a) || isNaN(b)) {
                reject("❌ Error: Ambos valores deben ser numeros");
            } 
            
            else {
                resolve(a + b);    // si ambos son numeros, se resuelve la promesa con la suma
            }
        }, 1000);  // simula espera de 1 segundo
    });
}




//----------------------------------------- CONSUMO DE API CON PROMESAS ----------------------------------------

// obtenemos referencias a los elementos del DOM
const btn = document.getElementById("btnCargar");           // boton para cargar los datos
const lista = document.getElementById("listaUsuarios");     // lista donde se mostraran los usuarios

// funcion que consulta una API externa usando fetch (que retorna una promesa)
const obtenerUsuarios = () => {
    fetch("https://jsonplaceholder.typicode.com/users")         // llamamos a la API
        .then(respuesta => {
            // verifica si la respuesta fue exitosa
            if (!respuesta.ok) throw new Error("❌ Error al consultar la API");
            return respuesta.json();       // convierte la respuesta a JSON
        })

        .then(usuarios => {
            // si todo va bien, mostramos los usuarios en pantalla
            lista.innerHTML = "";     // limpiamos la lista antes de mostrar

            // recorre cada usuario recibido y lo agregamos a la lista
            usuarios.forEach(usuario => {
                const li = document.createElement("li");
                li.textContent = ` ${usuario.name} | ${usuario.email} | ${usuario.address.city}`;  // mostramos nombre, email y ciudad
                lista.appendChild(li); 
            });
        })

        .catch(error => {
            // en caso de error (por conexion o datos), mostramos un mensaje de error en rojo
            lista.innerHTML = `<li style="color: red;">${error.message}</li>`;
        });
};

// Evento: cuando se hace click en el boton, se llama a la funcion obtenerUsuarios
btn.addEventListener("click", obtenerUsuarios);

