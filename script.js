document.addEventListener('DOMContentLoaded', () => {

    // 1. Controle da Exibição Interativa dos Anos de Títulos
    const teamCards = document.querySelectorAll('.team-card');
    const yearsPanel = document.getElementById('years-panel');
    const yearsList = document.getElementById('years-list');

    teamCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove destaque visual de outros cards se houver
            teamCards.forEach(c => c.style.backgroundColor = '');
            
            // Pega os dados armazenados na tag HTML "data-titles"
            const titles = card.getAttribute('data-titles');
            const country = card.querySelector('h3').textContent;

            // Alimenta e exibe o painel flutuante
            yearsList.textContent = `${country} ➔ ${titles}`;
            yearsPanel.classList.remove('hidden');

            // Destaca levemente o card selecionado
            card.style.backgroundColor = 'rgba(212, 175, 55, 0.05)';
        });
    });

    // 2. Sistema Rotativo de Curiosidades (Fatos da Copa)
    const facts = [
        "O maior artilheiro da história das Copas do Mundo é o alemão Miroslav Klose, com 16 gols marcados.",
        "A Copa do Mundo de 1930, no Uruguai, foi a única edição da história que não teve eliminatórias.",
        "O Brasil é a única seleção do planeta que disputou absolutamente todas as edições de Copa do Mundo.",
        "Pelé continua sendo o jogador mais jovem a vencer uma Copa do Mundo, com apenas 17 anos em 1958.",
        "A maior goleada registrada na história do torneio foi Hungria 10 x 1 El Salvador, na Copa de 1982."
    ];

    let currentFactIndex = 0;
    const factText = document.getElementById('fact-text');
    const nextFactBtn = document.getElementById('next-fact-btn');

    nextFactBtn.addEventListener('click', () => {
        // Avança no índice do array de forma circular
        currentFactIndex = (currentFactIndex + 1) % facts.length;
        
        // Efeito simples de transição de texto
        factText.style.opacity = 0;
        setTimeout(() => {
            factText.textContent = facts[currentFactIndex];
            factText.style.opacity = 1;
        }, 200);
    });
    
    // Suaviza a transição de opacidade definida acima
    factText.style.transition = "opacity 0.2s ease";

});