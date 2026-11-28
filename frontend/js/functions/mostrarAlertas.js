export function mostrarAlerta(mensagem, tipo = 'erro') {
    const container = document.querySelector('#container-alertas');
    if (!container) return;

    const card = document.createElement('div');
    card.className = 'alerta-card';

    if (tipo === 'erro' || tipo === 'sucesso') {
        card.classList.add(`alerta-${tipo}`);
        const icone = document.createElement('i');
        icone.className = tipo === 'erro' ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-check';
        card.appendChild(icone);
    }

    const texto = document.createElement('span');
    texto.textContent = mensagem;
    const fechar = document.createElement('button');
    fechar.className = 'alerta-fechar';
    fechar.setAttribute('aria-label', 'Fechar');
    fechar.textContent = '×';
    card.append(texto, fechar);
    container.appendChild(card);

    const timer = setTimeout(() => card.remove(), 6000);
    fechar.addEventListener('click', () => {
        clearTimeout(timer);
        card.remove();
    });
}

export function marcarErro(input) {
    const elementoVisual = input.closest('.caixa-input') || input;
    elementoVisual.classList.add('input-erro');
}

export function removerErro(input) {
    const elementoVisual = input.closest('.caixa-input') || input;
    elementoVisual.classList.remove('input-erro');
}
