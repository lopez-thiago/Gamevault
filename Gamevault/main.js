alert ("Bienvenido a Gamevault")
let total= 0
let continuar = "si"
function mostrarCatalogo() {
console.log ("Catalogo de juegos")
console.log (1 + ". Minecraft - $" + 15000)
console.log (2 + ". GTA V - $" + 12000)
console.log (3 + ". Red Dead Redemption 2 - $" + 20000)
console.log (4 + ". Hollow Knight - $" + 8000)
console.log (5 + ". Terraria - $" + 5000)
}
function calcularTotal(precio, cantidad){
 return precio * cantidad
}
const mostrarResultado = (mensaje) => {
    console.log(mensaje)
}
mostrarCatalogo();
while (continuar == "si"){ 
let eleccion = Number(prompt("elije el numero de juego que deseas añadir al carro"))
let cantidad = Number(prompt("¿Cuantas copias deseas añadir?"))
if (cantidad <= 0){console.log ("no se puede realizar la operacion")}
else{ if (eleccion == 1){ 
    console.log("Minecraft añadido al carrito")
     total += calcularTotal(15000, cantidad) ;
}
else 
    if (eleccion == 2){ 
    console.log("GTA V añadido al carrito")
     total += calcularTotal(12000, cantidad);
}
else 
    if (eleccion == 3){ 
    console.log("Red Dead Redemption 2 añadido al carrito")
     total += calcularTotal(20000, cantidad);
}
else 
    if (eleccion == 4){ 
    console.log("Hollow Knight añadido al carrito")
     total += calcularTotal(8000, cantidad);
}
else 
    if (eleccion == 5){ 
    console.log("Terraria añadido al carrito")
     total += calcularTotal(5000, cantidad);
}
else { 
    console.log("No se encontro el juego")
}

continuar = prompt("Desea continuar la compra si/no")
 }}
 mostrarResultado("El total de su compra es de $" + total)
alert("Compra realizada con exito,¡Vuelva pronto! ")