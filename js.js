const API_URL = 'http://localhost:8080/transacoes';

async function adicionarTransacao() {
    const descricao = document.getElementById('descricao').value.trim();
    const valor = parseFloat(document.getElementById('valor').value);
    const tipo = document.getElementById('tipo').value;
    const data = document.getElementById('data').value;

    msg.textContent = '';

    const novaTransacao = { 
        descricao, 
        valor, 
        tipo, 
        data 
    };

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json' },
            body: JSON.stringify(novaTransacao)
        });

        await listarTransacoes();
        limparFormulario();
}

async function listarTransacoes() {
    const tabela = document.getElementById('tabela');

        const response = await fetch(API_URL);
        const transacoes = await response.json();

        tabela.innerHTML = '';
        transacoes.forEach(transacao => {
            const transacao = document.createElement('tr');
            transacao.innerHTML = `
                <td>${transacao.id}</td>
                <td>${transacao.descricao}</td>
                <td>${transacao.valor}</td>
                <td>${transacao.tipo}</td>
                <td>${transacao.data}</td>
                <td><button onclick="deletarTransacao(${transacao.id})">Excluir</button></td>
            `;
            tabela.appendChild(tr);
        });
}

async function deletarTransacao(id) {
        const response = await fetch(`${API_URL}/${id}`, { 
            method: 'DELETE' 
        });
        return response.ok;
}

function limparFormulario() {
    document.getElementById('descricao').value = '';
    document.getElementById('valor').value = '';
    document.getElementById('tipo').value = '';
    document.getElementById('data').value = '';
}

listarTransacoes();
