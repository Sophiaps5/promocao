let valorCompra = 150;
let assinantePremium = false;

if (valorCompra > 100 && assinantePremium === true) {
    console.log("Promoção completa: desconto e frete grátis!");
} else if (valorCompra > 100) {
    console.log("Promoção: desconto aplicado.");
} else if (assinantePremium === true) {
    console.log("Promoção: frete grátis disponível.");
} else {
    console.log("Nenhuma promoção disponível.");
}

let temperatura = 30;

if (temperatura > 35) {
    console.log("Muito quente!");
} else if (temperatura >= 25) {
    console.log("Clima agradável.");
} else {
    console.log("Frio.");
}
