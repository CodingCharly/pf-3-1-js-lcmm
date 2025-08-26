//betterCal
const addtwonumbers = function (a, b) {
    return a + b;
};
const resttwonumbers = function (a, b) {
    return a - b;
};
const multiplytwonumbers = function (a, b) {
    return a * b;
};
const divideTwoNumbers = function (a, b) {
    return a / b;
};


const option = +prompt("selecciona una opcion\n 1. sumar\n 2. restar\n 3. multiplicar\n 4. dividir");

switch (option) {
    case 1:
        const num1 = +prompt ("Ingresa un numero");
        const num2 = +prompt ("Ingresa otro numero");
        console.log(addtwonumbers(num1, num2));
        break;  
    case 2:
        const num3 = +prompt ("Ingresa un numero");
        const num4 = +prompt ("Ingresa otro numero");
        console.log(resttwonumbers(num3, num4));
        break;
    case 3:
        const num5 = +prompt ("Ingresa un numero");
        const num6 = +prompt ("Ingresa otro numero");
        console.log(multiplytwonumbers(num5, num6));
        break;
    case 4:
        const num7 = +prompt ("Ingresa un numero");
        const num8 = +prompt ("Ingresa otro numero");
        console.log(divideTwoNumbers(num7, num8));
        break;
    default:
        console.log("Opción no válida");
}