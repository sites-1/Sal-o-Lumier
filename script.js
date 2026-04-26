// Função para criar o efeito infinito clonando os elementos
const carousel = document.querySelector('.carousel');
const items = Array.from(carousel.children);

// Clona cada item e adiciona ao final da lista
items.forEach(item => {
    const clone = item.cloneNode(true);
    carousel.appendChild(clone);
});

// Lógica de horário (já existente)
function verificarHorario() {
    const agora = new Date();
    const diaSemana = agora.getDay();
    const hora = agora.getHours();
    
    const statusDiv = document.getElementById('status-atendimento');
    
    if (diaSemana !== 0 && hora >= 10 && hora < 16) {
        statusDiv.innerHTML = "✨ Estamos ABERTOS! Agende seu horário.";
        statusDiv.style.color = "#28a745";
    } else {
        statusDiv.innerHTML = "🌙 Estamos FECHADOS. Funcionamos Seg-Sáb, das 10h às 16h.";
        statusDiv.style.color = "#d9534f";
    }
}

verificarHorario();