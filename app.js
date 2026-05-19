// 1. FUNÇÃO: Encapsula a lógica de cálculo e decisão
function calcularNivel(vitorias, derrotas) {
    // OPERADORES ARITMÉTICOS: Subtração para obter o saldo
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    // ESTRUTURA DE DECISÃO & OPERADORES LÓGICOS (>=, <=, &&)
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    // RETORNO DA FUNÇÃO: Envia a string formatada de volta
    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

// 2. VARIÁVEIS: Array (lista) contendo dados de múltiplos heróis para testar
const listaDePartidas = [
    { vitorias: 8, derrotas: 2 },    // Ferro
    { vitorias: 15, derrotas: 5 },   // Bronze
    { vitorias: 45, derrotas: 12 },  // Prata
    { vitorias: 72, derrotas: 30 },  // Ouro
    { vitorias: 120, derrotas: 40 }  // Imortal
];

console.log("--- PROCESSANDO RANGOS DOS HERÓIS ---");

// 3. LAÇO DE REPETIÇÃO: Percorre cada elemento da lista automaticamente
for (let i = 0; i < listaDePartidas.length; i++) {
    let heroiAtual = listaDePartidas[i];
    
    // CHAMADA DA FUNÇÃO: Passa os parâmetros de cada iteração do laço
    let resultado = calcularNivel(heroiAtual.vitorias, heroiAtual.derrotas);
    
    // SAÍDA PADRÃO
    console.log(resultado);
}
