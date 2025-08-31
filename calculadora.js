// Função chamar a tag "input" no arquivo "final.html" através do id "display";

let display = document.getElementById('display');

// Função de limpar conteúdo do botão "C";

function limparDisplay() {
    display.value = '';
}

// Função de deletar caractere do botão "DEL";

function deletarCaractere() {
    display.value = display.value.slice(0, - 1);
}

// Função de calcular resultado do botão "=";

function calculaResultado() {
    try {
        result = 0;
        result = eval(display.value);
        display.value = result.toFixed(3);
        switch(display.value) {
            case 'Infinity':
                display.value = 'Impos. dividir por 0';
        }
    } catch (error) {
        display.value = 'Erro';
        }
}

// Função de adicionar valor dos botões númericos, vírgula e dos sinais de cálculos básicos;

function adicionarValor(value) {
    display.value += value;
}

// Função de achar a raíz quadrada de um número;

function raizQuadrada() {
    result = 0;
    result = eval(Math.sqrt(display.value));
    display.value = result.toFixed(3);
}

// Função de retornar o fatorial de um número;

function fatorialNumero() {
    result = 0;
    result = eval(display.value);
    if (result === 0 || result === 1) {
        result1 = 1;
    }
    for (var i = result - 1; i >= 1; i--) {
        result *= i;
    }
    result1 = result;
    display.value = result1.toFixed(3);
}

// Função de logarítmo na base 2;

function calculaLogBase2() {
    result = 0;
    result = eval(Math.log2(display.value));
    display.value = result.toFixed(3);
    switch (display.value) {
        case '-Infinity':
            display.value = 'Nº não detectado'
    }
}

// Função de logarítmo na base 10;

function calculaLogBase10() {
    result = 0;
    result = eval(Math.log10(display.value));
    display.value = result.toFixed(3);
    switch (display.value) {
        case '-Infinity':
            display.value = 'Nº não detectado'
    }
}

// Função de logarítmo na base natural;

function calculaLogBaseN() {
    result = 0;
    result = eval(Math.log(display.value));
    display.value = result.toFixed(3);
    switch (display.value) {
        case '-Infinity':
            display.value = 'Nº não detectado'
    }
}