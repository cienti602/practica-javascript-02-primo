// Obtener el formulario
const formulario = document.getElementById("formulario");

// Cuando se presione el botón
formulario.addEventListener("submit", function(event) {

    // Evita que la página se recargue
    event.preventDefault();

    // Obtener el número ingresado
    let numero = parseInt(document.getElementById("numero").value);

    let primo = true;

    // Los números menores que 2 no son primos
    if (numero < 2) {
        primo = false;
    } else {

        // Verificar divisores
        for (let i = 2; i < numero; i++) {

            if (numero % i === 0) {
                primo = false;
                break;
            }

        }

    }

    // Mostrar resultado
    if (primo) {
        document.getElementById("resultado").innerHTML =
            "El número " + numero + " es primo.";
    } else {
        document.getElementById("resultado").innerHTML =
            "El número " + numero + " no es primo.";
    }

});