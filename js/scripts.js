
// Verifica se o DOM foi completamente carregado
document.addEventListener('DOMContentLoaded', () => {
    // Armazena os elementos do nav em uma variável
    const links = document.querySelectorAll('nav a');
    // O mesmo para as páginas
    const paginas = document.querySelectorAll('.pagina');

    // Faz um loop para cada link
    links.forEach(link => {
        // Adiciona um evento para monitorar os cliques do mouse para cada link
        link.addEventListener('click', e => {
        // Cria uma variável que irá obter o id da página clicada
        const idPagina = link.getAttribute('data-page');
        // Faz um loop removendo a classe "ativa" de todas as páginas (ficando o css "display: none")
        paginas.forEach(page => page.classList.remove('ativa'));
        // Adiciona a classe "ativa" apenas na página clicada (ativando o css "display: block")
        document.getElementById(idPagina).classList.add('ativa');
        });
    });
});