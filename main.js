// Função auxiliar para obter o valor de um input e garantir que é um número
function getNota(id) {
    const value = parseFloat(document.getElementById(id).value);
    // Retorna o valor se for um número válido, senão 0
    return isNaN(value) ? 0 : value;
}

// Função para calcular e exibir a média bimestral
function calcularMediaBimestral(bimestreNum) {
    const nota1 = getNota(`b${bimestreNum}n1`);
    const nota2 = getNota(`b${bimestreNum}n2`);
    
    // Média Bimestral: (nota 1 + nota 2) / 2
    const mediaBimestral = (nota1 + nota2) / 2;
    
    // Exibe a média no elemento correspondente
    document.getElementById(`media-b${bimestreNum}`).textContent = mediaBimestral.toFixed(2);
    
    return mediaBimestral;
}

// Adiciona "ouvintes de eventos" para calcular a média bimestral 
// sempre que uma nota é alterada
function setupBimestreListeners(bimestreNum) {
    const inputs = [
        document.getElementById(`b${bimestreNum}n1`),
        document.getElementById(`b${bimestreNum}n2`)
    ];
    
    inputs.forEach(input => {
        input.addEventListener('input', () => calcularMediaBimestral(bimestreNum));
    });
}

// Configura os listeners para os 4 bimestres
setupBimestreListeners(1);
setupBimestreListeners(2);
setupBimestreListeners(3);
setupBimestreListeners(4);


// Função principal para calcular a Média Final
function calcularMediaFinal() {
    // 1. Calcula as médias bimestrais
    const media1 = calcularMediaBimestral(1);
    const media2 = calcularMediaBimestral(2);
    const media3 = calcularMediaBimestral(3);
    const media4 = calcularMediaBimestral(4);

    // 2. Calcula a Média Final (soma todas as médias e divide por 4)
    // Se o aluno não tiver notas em um bimestre, a média dele será 0, o que é aceitável.
    const somaMedias = media1 + media2 + media3 + media4;
    const mediaFinal = somaMedias / 4;

    // 3. Exibe a Média Final
    const mediaFinalSpan = document.getElementById('media-final');
    mediaFinalSpan.textContent = mediaFinal.toFixed(2);

    // 4. Determina e exibe a Situação (usando 7.0 como média de aprovação)
    const situacaoSpan = document.getElementById('situacao');
    situacaoSpan.classList.remove('aprovado', 'reprovado'); // Limpa classes anteriores

    if (mediaFinal >= 7.0) {
        situacaoSpan.textContent = "APROVADO";
        situacaoSpan.classList.add('aprovado');
    } else {
        situacaoSpan.textContent = "REPROVADO";
        situacaoSpan.classList.add('reprovado');
    }
}

// Função para limpar todos os campos e resultados
function limparCampos() {
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.value = '0'; // Limpa o valor do input
    });

    const mediaBimestrais = document.querySelectorAll('[id^="media-b"]');
    mediaBimestrais.forEach(span => {
        span.textContent = '0.00'; // Limpa as médias bimestrais
    });

    // Limpa o resultado final
    document.getElementById('media-final').textContent = 'N/A';
    const situacaoSpan = document.getElementById('situacao');
    situacaoSpan.textContent = 'Aguardando cálculo...';
    situacaoSpan.classList.remove('aprovado', 'reprovado'); 
}

// Inicializa o cálculo das médias bimestrais na primeira carga
calcularMediaBimestral(1);
calcularMediaBimestral(2);
calcularMediaBimestral(3);
calcularMediaBimestral(4);