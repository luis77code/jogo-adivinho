const sorteio = Math.floor(Math.random() * 100 + 1);
const input = document.getElementById("inp");
const botao = document.getElementById("btnEnviar");
const clicouTotal = document.getElementById("clicouTotal");
let clicou = 0;
const resultado = document.createElement("p"); 
document.body.appendChild(resultado);

function atualizarTotal() {
    clicou++;
    clicouTotal.textContent = clicou + " tentativas.";
}

botao.addEventListener("click", function() {
    atualizarTotal();

    const usuario = Number(input.value);

    if (usuario > 100 || usuario < 1) {
        resultado.textContent = "Digite um número entre 1 e 100.";
    } else if (usuario < sorteio) {
        resultado.textContent = "O número sorteado é maior que " + usuario;
    } else if (usuario > sorteio) {
        resultado.textContent = "O número sorteado é menor que " + usuario;
    } else {
        if (clicou <= 10) {
            resultado.textContent = "Você acertou o número sorteado, " + usuario + " em menos de 10 tentativas. Ganhou R$" + usuario + ",00 no Pix.";
        } else {
            resultado.textContent = "Você acertou o número sorteado, " + usuario + "! Parabéns!";
        }
    }
});