document.getElementById('btn-calcular').addEventListener('click', function() {
    // Pega o valor inserido pelo usuário
    const hectares = parseFloat(document.getElementById('hectares').value);
    const resultadoDiv = document.getElementById('resultado');

    // Validação simples
    if (isNaN(hectares) || hectares <= 0) {
        alert("Por favor, digite um número de hectares válido.");
        return;
    }

    // Lógica do cálculo sustentável (Valores simulados baseados em médias de Agtechs)
    const aguaEconomizada = hectares * 15000; // 15.000 litros por hectare/ano
    const co2Reduzido = hectares * 320;       // 320 kg de CO2 evitado por ano
    const ganhoProdutividade = 18;            // Média estável de 18% de aumento

    // Inserindo os dados formatados na tela
    document.getElementById('res-agua').innerText = aguaEconomizada.toLocaleString('pt-BR');
    document.getElementById('res-co2').innerText = co2Reduzido.toLocaleString('pt-BR');
    document.getElementById('res-prod').innerText = ganhoProdutividade;

    // Mostra a div de resultados removendo a classe 'hidden'
    resultadoDiv.classList.remove('hidden');
});