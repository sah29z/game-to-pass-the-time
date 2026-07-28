const casas = document.querySelectorAll(".casa");
const status = document.getElementById("status");

let tabuleiro = ["", "", "", "", "", "", "", "", ""];
let jogoAtivo = true;

const jogador = "X";
const ia = "O";

const combinacoes = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

casas.forEach(casa => {
    casa.addEventListener("click", cliqueJogador);
});

function cliqueJogador(){

    const index = this.dataset.index;

    if(tabuleiro[index] != "" || !jogoAtivo)
        return;

    jogar(index, jogador);

    if(jogoAtivo){
        setTimeout(() => {

            let melhorJogada = minimax(tabuleiro, ia).index;
            jogar(melhorJogada, ia);

        },300);
    }

}

function jogar(index, simbolo){

    tabuleiro[index] = simbolo;
    casas[index].textContent = simbolo;

    let vencedor = verificarVencedor();

    if(vencedor){

        status.textContent = vencedor + " venceu!";
        jogoAtivo = false;
        return;

    }

    if(!tabuleiro.includes("")){

        status.textContent = "Empate";
        jogoAtivo = false;
        return;

    }

    status.textContent = simbolo == jogador ? "Vez da IA" : "Sua vez";

}

function reiniciar(){

    tabuleiro = ["", "", "", "", "", "", "", "", ""];
    jogoAtivo = true;

    status.textContent = "Sua vez";

    casas.forEach(casa => {
        casa.textContent = "";
        casa.style.background = "#1f2937";
        casa.style.color = "#fff";
    });

}

function verificarVencedor(){

    for(let c of combinacoes){

        const [a,b,d] = c;

        if(
            tabuleiro[a] != "" &&
            tabuleiro[a] == tabuleiro[b] &&
            tabuleiro[a] == tabuleiro[d]
        ){

            casas[a].style.background="#22c55e";
            casas[b].style.background="#22c55e";
            casas[d].style.background="#22c55e";

            return tabuleiro[a];

        }

    }

    return null;

}

function minimax(novoTabuleiro, jogadorAtual){

    const livres = [];

    for(let i = 0; i < novoTabuleiro.length; i++){
        if(novoTabuleiro[i] == ""){
            livres.push(i);
        }
    }

    if(verificarResultado(novoTabuleiro, jogador)){
        return {score: -10};
    }

    if(verificarResultado(novoTabuleiro, ia)){
        return {score: 10};
    }

    if(livres.length === 0){
        return {score: 0};
    }

    const movimentos = [];

    for(let i = 0; i < livres.length; i++){

        const movimento = {};
        movimento.index = livres[i];

        novoTabuleiro[livres[i]] = jogadorAtual;

        if(jogadorAtual == ia){
            movimento.score = minimax(novoTabuleiro, jogador).score;
        }else{
            movimento.score = minimax(novoTabuleiro, ia).score;
        }

        novoTabuleiro[livres[i]] = "";
        movimentos.push(movimento);
    }

    let melhorMovimento;

    if(jogadorAtual == ia){

        let melhorScore = -Infinity;

        for(let i = 0; i < movimentos.length; i++){

            if(movimentos[i].score > melhorScore){

                melhorScore = movimentos[i].score;
                melhorMovimento = i;

            }

        }

    }else{

        let melhorScore = Infinity;

        for(let i = 0; i < movimentos.length; i++){

            if(movimentos[i].score < melhorScore){

                melhorScore = movimentos[i].score;
                melhorMovimento = i;

            }

        }

    }

    return movimentos[melhorMovimento];
}

function verificarResultado(tab, simbolo){

    for(let c of combinacoes){

        const [a,b,d] = c;

        if(
            tab[a] == simbolo &&
            tab[b] == simbolo &&
            tab[d] == simbolo
        ){
            return true;
        }

    }

    return false;
}