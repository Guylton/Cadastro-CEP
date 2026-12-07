const formulario = document.getElementById('formulario');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoCep = document.getElementById('cep');
const campoRua = document.getElementById('rua');
const campoNumero = document.getElementById('numero');
const campoComplemento = document.getElementById('complemento');
const campoBairro = document.getElementById('bairro');
const campoCidade = document.getElementById('cidade');
const campoEstado = document.getElementById('estado');
const mensagem = document.getElementById('mensagem');

campoCep.addEventListener('input', async function() {
    const cep = campoCep.value.replace(/\D/g, '');

    campoRua.value = '';
    campoBairro.value = '';
    campoCidade.value = '';
    campoEstado.value = '';

    if (cep.length !== 8) {
        mensagem.textContent = 'Digite um CEP com 8 digitos.';
        return;
    }
    mensagem.textContent = 'Consultando CEP...';
    
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        if (!resposta.ok) {
            throw new Error('Falha na Consulta do CEP');
        }

        const dados = await resposta.json();
        
        if (dados.erro) {
            
            mensagem.textContent = 'CEP não encontrado.';
            return;
    }
        campoRua.value = dados.logradouro;
        campoBairro.value = dados.bairro;
        campoCidade.value = dados.localidade;
        campoEstado.value = dados.uf;
        mensagem.textContent = 'Endereço preenchido com sucesso.';
    } catch (erro) {
        mensagem.textContent = 'Não foi possível consultar o CEP.';
        console.error(erro);
    }
});

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    const usuario = {
        nome: campoNome.value,
        email: campoEmail.value,
        cep: campoCep.value,
        rua: campoRua.value,
        numero: campoNumero.value,
        complemento: campoComplemento.value,
        bairro: campoBairro.value,
        cidade: campoCidade.value,
        estado: campoEstado.value
        };
    
    try {
        localStorage.setItem('usuario', JSON.stringify(usuario));

        mensagem.textContent = 'Dados salvos com sucesso.';
    } catch (erro) {
        mensagem.textContent = 'Não foi possível salvar os dados.';
        console.error(erro);
    }
});

function carregarCadastro() {
    try {
        const dadosSalvos = localStorage.getItem('usuario');
        if (!dadosSalvos) {
            return;
        }

        const usuario = JSON.parse(dadosSalvos);
        campoNome.value = usuario.nome || '';
        campoEmail.value = usuario.email || '';
        campoCep.value = usuario.cep || '';
        campoRua.value = usuario.rua || '';
        campoNumero.value = usuario.numero || '';
        campoComplemento.value = usuario.complemento || '';
        campoBairro.value = usuario.bairro || '';
        campoCidade.value = usuario.cidade || '';
        campoEstado.value = usuario.estado || '';
        mensagem.textContent = 'Dados carregados com sucesso.';
    } catch (erro) {
        mensagem.textContent = 'Não foi possível carregar os dados.';
        console.error(erro);
    }
}

carregarCadastro();