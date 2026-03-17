// Função assíncrona para converter Real (BRL) para Dólar (USD)
async function converter() {

    // Pega o valor digitado no campo de input com id "valorReais"
    const reais = document.getElementById("valorReais").value;

    // Seleciona o elemento onde o resultado será exibido na página
    const campoDescricao = document.getElementById("resultado");

    const chave = "85877e2a9a58fbc73d7558e6";

    // URL da API que retorna as cotações das moedas com base no Real (BRL)
    const url = `https://v6.exchangerate-api.com/v6/85877e2a9a58fbc73d7558e6/latest/BRL`;

    try {

        // Faz a requisição para a API
        const resposta = await fetch(url);

        // Converte a resposta da API para formato JSON
        const dados = await resposta.json();

        // Verifica se a resposta da API foi bem-sucedida
        if (dados.result === "success") {

            // Pega a cotação do Dólar (USD)
            const cotacao = dados.conversion_rates.USD;

            // Calcula o valor convertido de reais para dólares
            const total = reais * cotacao;

            // Mostra o resultado na página com duas casas decimais
            campoDescricao.innerHTML = "Em Dólar: $ " + total.toFixed(2);

            campoDescricao.style.color = "#28a745";

        } else {

            campoDescricao.innerHTML = "Erro: Chave inválida!";
        }

    } catch (Erro) {

        campoDescricao.innerHTML = "Erro: Sem Conexão com a internet!";

        campoDescricao.style.color = "#dc3545";
    }
}