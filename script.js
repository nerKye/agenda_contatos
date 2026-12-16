const form = document.getElementById('form-contato');
const inputNome = document.getElementById('nome');
const inputTelefone = document.getElementById('telefone');
const corpoTabela = document.getElementById('lista-contatos');
const mensagem = document.getElementById('mensagem');
const contador = document.getElementById('contador');

const telefones = [];

// Formata o telefone enquanto a pessoa digita: (11) 91234-5678
inputTelefone.addEventListener('input', function () {
    const numeros = inputTelefone.value.replace(/\D/g, '').slice(0, 11);
    let formatado = numeros;

    if (numeros.length > 2) {
        formatado = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2);
    }
    if (numeros.length > 6) {
        const meio = numeros.length === 11 ? 7 : 6;
        formatado = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2, meio) + '-' + numeros.slice(meio);
    }

    inputTelefone.value = formatado;
});

form.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nome = inputNome.value.trim();
    const telefone = inputTelefone.value;
    const somenteNumeros = telefone.replace(/\D/g, '');

    if (nome === '') {
        mostraMensagem('Digite o nome do contato.', 'erro');
        inputNome.focus();
        return;
    }

    if (somenteNumeros.length < 10) {
        mostraMensagem('Digite um telefone com DDD, como (11) 91234-5678.', 'erro');
        inputTelefone.focus();
        return;
    }

    if (telefones.includes(somenteNumeros)) {
        mostraMensagem('O telefone ' + telefone + ' já está na agenda.', 'erro');
        inputTelefone.focus();
        return;
    }

    adicionaLinha(nome, telefone);
    telefones.push(somenteNumeros);
    atualizaContador();

    mostraMensagem('Contato de ' + nome + ' salvo na agenda.', 'sucesso');
    form.reset();
    inputNome.focus();
});

function adicionaLinha(nome, telefone) {
    const linhaVazia = corpoTabela.querySelector('.vazio');
    if (linhaVazia) {
        linhaVazia.remove();
    }

    const linha = document.createElement('tr');
    const celulaNome = document.createElement('td');
    const celulaTelefone = document.createElement('td');

    celulaNome.textContent = nome;
    celulaTelefone.textContent = telefone;

    linha.appendChild(celulaNome);
    linha.appendChild(celulaTelefone);
    corpoTabela.appendChild(linha);
}

function atualizaContador() {
    const total = telefones.length;
    contador.textContent = total === 1 ? '1 contato cadastrado' : total + ' contatos cadastrados';
}

function mostraMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = 'mensagem mensagem--' + tipo;
}
