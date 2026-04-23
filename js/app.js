document.addEventListener("DOMContentLoaded", () => {
    // Configurar os links de navegação para as diferentes telas
    const navLinks = document.querySelectorAll('nav a');
    
    // A ordem dos links no nav é sempre: Início, Upload, Configurações, Assinatura, Auditoria
    const pages = [
        'index.html',
        'upload.html',
        'configuracoes.html',
        'assinatura.html',
        'auditoria.html'
    ];

    navLinks.forEach((link, index) => {
        if (pages[index]) {
            link.href = pages[index];
        }
    });

    // Exemplo de como usar o Supabase caso esteja configurado
    if (window.db) {
        console.log("Supabase inicializado com sucesso.");
        // Exemplo: window.db.from('documentos').select('*').then(console.log);
    }
});
