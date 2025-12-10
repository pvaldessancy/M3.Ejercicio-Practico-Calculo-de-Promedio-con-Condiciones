// Solicitar las tres notas al usuario
var nota1 = parseFloat(prompt("Ingrese la nota 1 (de las 3 notas):"));
var nota2 = parseFloat(prompt("Ingrese la nota 2 (de las 3 notas):"));
var nota3 = parseFloat(prompt("Ingrese la nota 3 (de las 3 notas):"));

// Calcular el promedio
var promedio = (nota1 + nota2 + nota3) / 3;

// Preparar el mensaje según el promedio
var mensaje = "";

// Verificar las condiciones
if (promedio >= 6.0) {
    mensaje = "¡Excelente! Tienes promedio " + promedio.toFixed(2);
} else if (promedio >= 5.0 && promedio < 6.0) {
    mensaje = "Tienes promedio " + promedio.toFixed(2) + ". ¡Sigue adelante, puedes mejorar!";
} else if (promedio >= 4.0 && promedio < 5.0) {
    mensaje = "Tienes promedio " + promedio.toFixed(2) + ". Debes esforzarte más";
} else { // Menor a 4.0
    mensaje = "Has reprobado con promedio " + promedio.toFixed(2);
}

// Mostrar el resultado de las tres maneras solicitadas
document.write(mensaje);
window.alert(mensaje);
console.log(mensaje);
