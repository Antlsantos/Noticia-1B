document.addEventListener("DOMContentLoaded", () => {
    // Captura o elemento HTML onde a data será exibida
    const dateElement = document.getElementById("publish-date");
    
    // Obtém a data atual do sistema
    const currentDate = new Date();
    
    // Formata a data para o padrão brasileiro (DD/MM/AAAA)
    const formattedDate = currentDate.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
    
    // Insere a data formatada no documento
    if (dateElement) {
        dateElement.textContent = formattedDate;
    }
});