// Funcionalidade mínima para trocar páginas
function showPage(pageId) {
    // Esconde todas
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostra a clicada
    document.getElementById(`${pageId}-page`).classList.add('active');

    console.log(`Mostrando página: ${pageId}`);
}

// Configura os botões
document.querySelectorAll('[data-page]').forEach(button => {
    button.addEventListener('click', () => {
        showPage(button.dataset.page);
    });
});
// Mostra a home ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    showPage('home'); // Mostra a home inicialmente
});