// Função que calcula o saldo e define o nível rankeado
function calcularNivel(vitorias, derrotas) {
    // Calcula o saldo de partidas rankeadas
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    // Estrutura de decisão para determinar o nível baseado nas VITÓRIAS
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

    // Retorna a mensagem formatada
    return `O Herói tem de saldo de ${saldoVictorias} está no nível de ${nivel}`;
}

// Entrada dos dados (Lendo vitórias e derrotas sequencialmente)
let vitorias = parseInt(gets());
let derrotas = parseInt(gets());

// Executa a função e exibe o resultado no STDOUT
console.log(calcularNivel(vitorias, derrotas));