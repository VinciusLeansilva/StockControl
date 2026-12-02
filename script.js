// 1. PERMISSÕES E DADOS DE EXEMPLO
const PERMISSOES = {
    Gerente:    ['vendas', 'cadastros', 'separacao', 'expedicao', 'suporte', 'admin'],
    Supervisor: ['vendas', 'cadastros', 'separacao', 'expedicao', 'suporte'],
    Estoquista: ['cadastros', 'separacao', 'expedicao', 'suporte'],
    Vendedor:   ['vendas', 'suporte'],
    Assistente: ['separacao', 'expedicao', 'suporte']
};

const NOMES_STATUS = {
    em_separacao: 'Aguardando separação',
    separado:     'Separado',
    pronto_envio: 'Pronto para envio',
    enviado:      'Enviado'
};

function criarDadosIniciais() {
    const hoje = new Date().toISOString().slice(0, 10);
    return {
        seq: { usuarios: 5, categorias: 6, produtos: 6, movimentacoes: 3, pedidos: 2, pedido_itens: 2, historico: 2 },
        usuarios: [
            { id: 1, nome: 'Felipe',  email: 'estoquista@gmail.com', telefone: '(47) 99999-0001', senha: '123456', cargo: 'Estoquista' },
            { id: 2, nome: 'Vitor',   email: 'assistente@gmail.com', telefone: '(47) 99999-0002', senha: '123456', cargo: 'Assistente' },
            { id: 3, nome: 'Gustavo', email: 'gerente@gmail.com',    telefone: '(47) 99999-0003', senha: '123456', cargo: 'Gerente' },
            { id: 4, nome: 'João',    email: 'supervisor@gmail.com', telefone: '(47) 99999-0004', senha: '123456', cargo: 'Supervisor' },
            { id: 5, nome: 'Maria',   email: 'vendedor@gmail.com',   telefone: '(47) 99999-0005', senha: '123456', cargo: 'Vendedor' }
        ],
        historico_login: [
            { id: 1, usuario_id: 3, logou_em: hoje + ' 10:20' },
            { id: 2, usuario_id: 1, logou_em: hoje + ' 14:15' }
        ],
        categorias: [
            { id: 1, nome: 'Dispositivos e Wearables' }, { id: 2, nome: 'Periféricos e Acessórios' },
            { id: 3, nome: 'Componentes e Peças' },      { id: 4, nome: 'Casa Inteligente' },
            { id: 5, nome: 'Serviços especializados' },  { id: 6, nome: 'Máquina de lavar' }
        ],
        produtos: [
            { id: 1, nome: 'Tampa de Vidro Lavadora Brastemp', sku: 'W11225557', preco: 287.99, estoque: 36, estoque_minimo: 5, cod_barras: '7891129255571', fornecedor: 'Whirlpool', plataforma: 'Mercado Livre', descricao: 'Tampa móvel temperada.', localizacao: 'Matriz - A21 Caixa 5', imagem: '', categoria_id: 6, status: 'publicado' },
            { id: 2, nome: 'Filtro Secadora Brastemp', sku: '326043145', preco: 64.90, estoque: 12, estoque_minimo: 5, cod_barras: '7891129000011', fornecedor: 'Whirlpool', plataforma: 'Mercado Livre', descricao: 'Filtro de fiapos.', localizacao: 'Matriz - B03 Caixa 2', imagem: '', categoria_id: 3, status: 'publicado' },
            { id: 3, nome: 'Válvula Lavadora Brastemp', sku: 'W11245250', preco: 49.99, estoque: 3, estoque_minimo: 5, cod_barras: '7891129000028', fornecedor: 'Whirlpool', plataforma: 'Shopee', descricao: 'Válvula de entrada.', localizacao: 'Matriz - B07 Caixa 1', imagem: '', categoria_id: 6, status: 'publicado' },
            { id: 4, nome: 'Teclado Mecânico RGB', sku: 'TEC-RGB-01', preco: 349.90, estoque: 50, estoque_minimo: 10, cod_barras: '7890000000011', fornecedor: 'TechParts', plataforma: 'Loja própria', descricao: 'Teclado mecânico.', localizacao: 'Matriz - D01', imagem: '', categoria_id: 2, status: 'publicado' },
            { id: 5, nome: 'Mouse Gamer Pro', sku: 'MOU-PRO-01', preco: 159.90, estoque: 4, estoque_minimo: 10, cod_barras: '7890000000028', fornecedor: 'TechParts', plataforma: 'Loja própria', descricao: 'Mouse 16000 DPI.', localizacao: 'Matriz - D02', imagem: '', categoria_id: 2, status: 'publicado' },
            { id: 6, nome: 'Headset Bluetooth', sku: 'HEA-BT-01', preco: 219.90, estoque: 2, estoque_minimo: 5, cod_barras: '7890000000035', fornecedor: 'TechParts', plataforma: 'Amazon', descricao: 'Headset sem fio.', localizacao: 'Matriz - D03', imagem: '', categoria_id: 1, status: 'rascunho' }
        ],
        movimentacoes: [
            { id: 1, produto_id: 4, tipo: 'entrada', quantidade: 50, usuario_id: 3, criado_em: hoje + ' 09:00' },
            { id: 2, produto_id: 5, tipo: 'saida',   quantidade: 15, usuario_id: 3, criado_em: hoje + ' 11:30' },
            { id: 3, produto_id: 1, tipo: 'entrada', quantidade: 20, usuario_id: 4, criado_em: hoje + ' 13:45' }
        ],
        pedidos: [
            { id: 1, numero: '1385', destinatario: 'Havan.SA', transportadora: 'Correio', data_emissao: '2026-05-29', volumes: null, status: 'em_separacao' },
            { id: 2, numero: '1351', destinatario: 'Havan.SA', transportadora: 'Correio', data_emissao: '2026-06-09', volumes: null, status: 'em_separacao' }
        ],
        pedido_itens: [
            { id: 1, pedido_id: 1, produto_id: 1, quantidade: 15 },
            { id: 2, pedido_id: 2, produto_id: 1, quantidade: 10 }
        ]
    };
}

// 2. BANCO NO LOCALSTORAGE E FUNÇÕES AUXILIARES SIMPLES
let banco = JSON.parse(localStorage.getItem('stockcontrol_db_v2') || 'null');
if (!banco || !banco.produtos) {
    banco = criarDadosIniciais();
    localStorage.setItem('stockcontrol_db_v2', JSON.stringify(banco));
}

let usuarioAtual = JSON.parse(localStorage.getItem('stockcontrol_usuario') || 'null');
let filtroProduto = 'publicado';
let etapaSeparacao = 'em_separacao';
let fotoProdutoTemp = '';

function pegar(seletor) { return document.querySelector(seletor); }
function salvarBanco() { localStorage.setItem('stockcontrol_db_v2', JSON.stringify(banco)); }
function gerarId(tabela) { banco.seq[tabela] = (banco.seq[tabela] || 0) + 1; return banco.seq[tabela]; }
function formatarMoeda(valor) { return 'R$ ' + Number(valor || 0).toFixed(2).replace('.', ','); }

function agoraTexto() {
    const d = new Date();
    return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function podeAcessar(area) {
    if (!usuarioAtual) return false;
    return (PERMISSOES[usuarioAtual.cargo] || []).includes(area);
}

function buscarPorId(lista, id) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].id === Number(id)) return lista[i];
    }
    return null;
}

function mostrarAviso(texto) {
    const caixa = pegar('#avisoFlutuante');
    caixa.textContent = texto;
    caixa.classList.remove('escondido');
    setTimeout(function () { caixa.classList.add('escondido'); }, 3000);
}

function registrarMovimentacao(produtoId, tipo, quantidade) {
    banco.movimentacoes.push({ id: gerarId('movimentacoes'), produto_id: produtoId, tipo: tipo, quantidade: quantidade, usuario_id: usuarioAtual ? usuarioAtual.id : null, criado_em: agoraTexto() });
}

// 3. LOGIN, TEMA E MENU
if (localStorage.getItem('tema') === 'claro') document.body.classList.add('claro');

function verificarLogin() {
    if (!usuarioAtual) {
        pegar('#telaLogin').classList.remove('escondido');
        pegar('#sistema').classList.add('escondido');
        const salvo = localStorage.getItem('lembrar_email') || '';
        pegar('#loginEmail').value = salvo;
        pegar('#loginLembrar').checked = salvo !== '';
        pegar('#loginSenha').value = '';
        return;
    }
    pegar('#telaLogin').classList.add('escondido');
    pegar('#sistema').classList.remove('escondido');
    pegar('#usuarioTopo').textContent = usuarioAtual.nome + ' (' + usuarioAtual.cargo + ')';
    montarMenu();
    irPara('inicio');
}

function montarMenu() {
    const opcoes = [
        { id: 'inicio', nome: 'Painel Inicial', perm: '' },
        { id: 'vendas', nome: 'Vendas', perm: 'vendas' },
        { id: 'cadastros', nome: 'Cadastros', perm: 'cadastros' },
        { id: 'separacao', nome: 'Separação', perm: 'separacao' },
        { id: 'expedicao', nome: 'Expedição', perm: 'expedicao' },
        { id: 'suporte', nome: 'Suporte', perm: 'suporte' }
    ];
    let html = '';
    opcoes.forEach(function (item) {
        if (item.perm === '' || podeAcessar(item.perm)) html += `<button type="button" data-ir="${item.id}">${item.nome}</button>`;
    });
    html += '<hr><button type="button" data-ir="configuracoes">Configurações</button><button type="button" id="btnSair">Sair</button>';
    pegar('#botoesMenu').innerHTML = html;
}

function irPara(secao) {
    if (secao !== 'inicio' && secao !== 'configuracoes' && !podeAcessar(secao)) return mostrarAviso('Sem permissão para esta área.');

    document.querySelectorAll('.secao').forEach(function (bloco) { bloco.classList.add('escondido'); });
    pegar('#secao-' + secao).classList.remove('escondido');

    document.querySelectorAll('#botoesMenu button').forEach(function (btn) { btn.classList.toggle('ativo', btn.dataset.ir === secao); });
    pegar('#menuLateral').classList.remove('aberto');
    pegar('#tituloPagina').textContent = secao.toUpperCase();

    if (secao === 'inicio') carregarInicio();
    if (secao === 'cadastros') carregarProdutos();
    if (secao === 'vendas') carregarVendas();
    if (secao === 'separacao') carregarSeparacao();
    if (secao === 'expedicao') carregarExpedicao();
    if (secao === 'configuracoes') carregarConfiguracoes();
}

// 4. TELAS DO SISTEMA
function carregarInicio() {
    pegar('#textoBoasVindas').textContent = 'Bem-vindo, ' + usuarioAtual.nome + '!';
    let somaEstoque = 0, qtdBaixo = 0, pendentes = 0;

    banco.produtos.forEach(function (p) {
        somaEstoque += Number(p.estoque);
        if (Number(p.estoque) <= Number(p.estoque_minimo)) qtdBaixo++;
    });
    banco.pedidos.forEach(function (ped) { if (ped.status !== 'enviado') pendentes++; });

    pegar('#totalItens').textContent = somaEstoque;
    pegar('#totalProdutos').textContent = banco.produtos.length + ' produtos cadastrados';
    pegar('#totalBaixo').textContent = qtdBaixo;
    pegar('#totalPedidos').textContent = pendentes;

    let html = '';
    banco.movimentacoes.slice(-6).reverse().forEach(function (m) {
        const prod = buscarPorId(banco.produtos, m.produto_id);
        const usu = buscarPorId(banco.usuarios, m.usuario_id);
        const sinal = m.tipo === 'entrada' ? '+' : '-';
        html += `<tr><td>${m.criado_em}</td><td>${m.tipo.toUpperCase()}</td><td>${prod ? prod.nome : 'Removido'}</td><td>${sinal}${m.quantidade} un.</td><td>${usu ? usu.nome : '-'}</td></tr>`;
    });
    pegar('#tabelaMovimentacoes').innerHTML = html || '<tr><td colspan="5">Sem movimentações.</td></tr>';
}

function carregarProdutos() {
    document.querySelectorAll('#abasProdutos button').forEach(function (b) { b.classList.toggle('ativo', b.dataset.filtro === filtroProduto); });
    const busca = pegar('#buscaProduto').value.toLowerCase();
    let html = '';

    banco.produtos.forEach(function (p) {
        if (filtroProduto === 'baixo' && Number(p.estoque) > Number(p.estoque_minimo)) return;
        if (filtroProduto === 'publicado' && p.status !== 'publicado') return;
        if (filtroProduto === 'rascunho' && p.status !== 'rascunho') return;

        const texto = (p.nome + ' ' + p.sku + ' ' + (p.cod_barras || '') + ' ' + (p.localizacao || '')).toLowerCase();
        if (busca && !texto.includes(busca)) return;

        const cat = buscarPorId(banco.categorias, p.categoria_id);
        const cor = Number(p.estoque) <= Number(p.estoque_minimo) ? 'vermelho-texto' : '';
        const foto = p.imagem ? `<img src="${p.imagem}" class="foto-mini" alt="">` : '';
        html += `<tr>
            <td>${foto}<strong>${p.nome}</strong></td>
            <td>${p.sku}<br><span class="texto-pequeno">${p.cod_barras || ''}</span></td>
            <td>${cat ? cat.nome : '-'}</td>
            <td><strong>${p.localizacao || 'Não informado'}</strong></td>
            <td>${formatarMoeda(p.preco)}</td>
            <td class="${cor}">${p.estoque} un.</td>
            <td><button type="button" class="botao azul" data-acao="editar-produto" data-id="${p.id}">Editar</button></td>
        </tr>`;
    });
    pegar('#tabelaProdutos').innerHTML = html || '<tr><td colspan="7">Nenhum produto encontrado.</td></tr>';
}

function abrirModalProduto(id) {
    pegar('#formProduto').reset();
    pegar('#erroProduto').classList.add('escondido');

    let opcoesCat = '<option value="">Sem categoria</option>';
    banco.categorias.forEach(function (c) { opcoesCat += `<option value="${c.id}">${c.nome}</option>`; });
    pegar('#prodCategoria').innerHTML = opcoesCat;

    const prod = id ? buscarPorId(banco.produtos, id) : null;
    pegar('#tituloModalProduto').textContent = prod ? 'Editar Produto' : 'Novo Produto';
    pegar('#btnExcluirProd').classList.toggle('escondido', !prod);
    pegar('#prodId').value = prod ? prod.id : '';
    fotoProdutoTemp = prod ? (prod.imagem || '') : '';

    if (prod) {
        pegar('#prodNome').value = prod.nome;
        pegar('#prodSku').value = prod.sku;
        pegar('#prodCategoria').value = prod.categoria_id || '';
        pegar('#prodPreco').value = prod.preco;
        pegar('#prodEstoque').value = prod.estoque;
        pegar('#prodMinimo').value = prod.estoque_minimo;
        pegar('#prodLocal').value = prod.localizacao || '';
        pegar('#prodBarras').value = prod.cod_barras || '';
        pegar('#prodFornecedor').value = prod.fornecedor || '';
        pegar('#prodPlataforma').value = prod.plataforma || '';
        pegar('#prodDescricao').value = prod.descricao || '';
    }
    pegar('#modalProduto').classList.remove('escondido');
}

function salvarProduto(statusEscolhido) {
    const id = Number(pegar('#prodId').value || 0);
    const nome = pegar('#prodNome').value.trim();
    const sku = pegar('#prodSku').value.trim();
    const estoque = Number(pegar('#prodEstoque').value || 0);

    if (!nome || !sku) {
        pegar('#erroProduto').textContent = 'Preencha Nome e SKU.';
        pegar('#erroProduto').classList.remove('escondido');
        return;
    }
    for (let i = 0; i < banco.produtos.length; i++) {
        if (banco.produtos[i].sku.toLowerCase() === sku.toLowerCase() && banco.produtos[i].id !== id) {
            pegar('#erroProduto').textContent = 'Já existe outro produto com este SKU.';
            pegar('#erroProduto').classList.remove('escondido');
            return;
        }
    }

    const existente = id ? buscarPorId(banco.produtos, id) : null;
    const estoqueAntigo = existente ? Number(existente.estoque) : 0;
    const dados = {
        id: id || gerarId('produtos'),
        nome: nome,
        sku: sku,
        categoria_id: Number(pegar('#prodCategoria').value) || null,
        preco: Number(pegar('#prodPreco').value),
        estoque: estoque,
        estoque_minimo: Number(pegar('#prodMinimo').value || 0),
        localizacao: pegar('#prodLocal').value.trim(),
        cod_barras: pegar('#prodBarras').value.trim(),
        fornecedor: pegar('#prodFornecedor').value.trim(),
        plataforma: pegar('#prodPlataforma').value.trim(),
        descricao: pegar('#prodDescricao').value.trim(),
        imagem: fotoProdutoTemp,
        status: statusEscolhido
    };

    if (existente) banco.produtos[banco.produtos.indexOf(existente)] = dados;
    else banco.produtos.push(dados);

    if (estoque !== estoqueAntigo) {
        registrarMovimentacao(dados.id, estoque > estoqueAntigo ? 'entrada' : 'saida', Math.abs(estoque - estoqueAntigo));
    }
    salvarBanco();
    pegar('#modalProduto').classList.add('escondido');
    filtroProduto = statusEscolhido;
    carregarProdutos();
    mostrarAviso('Produto salvo!');
}

function carregarVendas() {
    if (!pegar('#vendaData').value) pegar('#vendaData').value = new Date().toISOString().slice(0, 10);

    let opcoes = '';
    banco.produtos.forEach(function (p) {
        if (p.status === 'publicado') opcoes += `<option value="${p.id}">${p.nome} (${p.estoque} un.)</option>`;
    });
    pegar('#vendaProduto').innerHTML = opcoes;

    let html = '';
    banco.pedidos.slice().reverse().forEach(function (ped) {
        html += `<tr><td>#${ped.numero}</td><td>${ped.destinatario}</td><td>${ped.data_emissao}</td><td>${ped.transportadora}</td><td><span class="selo-status">${NOMES_STATUS[ped.status]}</span></td></tr>`;
    });
    pegar('#tabelaVendas').innerHTML = html || '<tr><td colspan="5">Nenhum pedido criado.</td></tr>';
}

function carregarSeparacao() {
    const etapas = [{ id: 'em_separacao', nome: 'Em separação' }, { id: 'separado', nome: 'Separado' }, { id: 'pronto_envio', nome: 'Pronto para envio' }];
    let htmlAbas = '';
    etapas.forEach(function (et) {
        const cont = banco.pedidos.filter(function (p) { return p.status === et.id; }).length;
        htmlAbas += `<button type="button" data-etapa="${et.id}" class="${etapaSeparacao === et.id ? 'ativo' : ''}">${et.nome} (${cont})</button>`;
    });
    pegar('#abasSeparacao').innerHTML = htmlAbas;

    const busca = pegar('#buscaSeparacao').value.toLowerCase();
    let htmlPedidos = '';

    banco.pedidos.forEach(function (ped) {
        if (ped.status !== etapaSeparacao) return;
        if (busca && !(ped.numero + ' ' + ped.destinatario).toLowerCase().includes(busca)) return;

        const travado = ped.status !== 'em_separacao' ? 'disabled' : '';
        let linhas = '';
        banco.pedido_itens.forEach(function (item) {
            if (item.pedido_id !== ped.id) return;
            const prod = buscarPorId(banco.produtos, item.produto_id);
            linhas += `<tr><td>${prod ? prod.sku : '-'}</td><td>${prod ? prod.nome : '-'}</td><td>${item.quantidade} un.</td><td><strong>${prod ? prod.localizacao : '-'}</strong></td><td><button type="button" class="botao vermelho" data-acao="remover-item" data-id="${item.id}" ${travado}>Remover</button></td></tr>`;
        });

        htmlPedidos += `<div class="caixa">
            <div class="cabecalho-linha"><strong>Pedido #${ped.numero} — ${ped.destinatario}</strong><span class="selo-status">${NOMES_STATUS[ped.status]} | Volumes: ${ped.volumes || 'Não informado'}</span></div>
            <table class="tabela"><thead><tr><th>SKU</th><th>Produto</th><th>Qtd.</th><th>Local</th><th>Ação</th></tr></thead><tbody>${linhas}</tbody></table>
            <div class="linha-form" style="margin-top:12px">
                <button type="button" class="botao verde" data-acao="separar-pedido" data-id="${ped.id}" ${travado}>Separar Pedido (Baixar Estoque)</button>
                <input type="number" id="vol-${ped.id}" min="1" placeholder="Nº volumes" value="${ped.volumes || ''}" style="max-width:140px">
                <button type="button" class="botao azul" data-acao="salvar-volumes" data-id="${ped.id}">Salvar Volumes</button>
            </div>
        </div>`;
    });
    pegar('#listaSeparacao').innerHTML = htmlPedidos || '<div class="caixa">Nenhum pedido nesta etapa.</div>';
}

function separarPedido(pedidoId) {
    const ped = buscarPorId(banco.pedidos, pedidoId);
    if (!ped || ped.status !== 'em_separacao') return;

    const itens = banco.pedido_itens.filter(function (i) { return i.pedido_id === ped.id; });
    for (let i = 0; i < itens.length; i++) {
        const prod = buscarPorId(banco.produtos, itens[i].produto_id);
        if (!prod || Number(prod.estoque) < Number(itens[i].quantidade)) return alert('Estoque insuficiente para separar este pedido!');
    }
    itens.forEach(function (it) {
        const prod = buscarPorId(banco.produtos, it.produto_id);
        prod.estoque -= Number(it.quantidade);
        registrarMovimentacao(prod.id, 'saida', Number(it.quantidade));
    });
    ped.status = ped.volumes ? 'pronto_envio' : 'separado';
    etapaSeparacao = ped.status;
    salvarBanco();
    carregarSeparacao();
    mostrarAviso('Pedido separado!');
}

function carregarExpedicao() {
    let html = '';
    banco.pedidos.forEach(function (ped) {
        if (ped.status === 'em_separacao') return;
        let acao = '<span class="verde-texto">✔ Enviado</span>';
        if (ped.status === 'pronto_envio') acao = `<button type="button" class="botao verde" data-acao="enviar-pedido" data-id="${ped.id}">Marcar como enviado</button>`;
        else if (ped.status === 'separado') acao = '<button type="button" class="botao cinza" data-acao="ir-volumes">Informar volumes</button>';

        html += `<tr><td>#${ped.numero}</td><td>${ped.destinatario}</td><td>${ped.transportadora}</td><td>${ped.volumes || '-'}</td><td><span class="selo-status">${NOMES_STATUS[ped.status]}</span></td><td>${acao}</td></tr>`;
    });
    pegar('#tabelaExpedicao').innerHTML = html || '<tr><td colspan="6">Nenhum pedido para expedição.</td></tr>';
}

function carregarConfiguracoes() {
    pegar('#campoMeuNome').value = usuarioAtual.nome;
    if (!podeAcessar('admin')) return pegar('#areaGerente').classList.add('escondido');
    pegar('#areaGerente').classList.remove('escondido');

    let htmlUsu = '', htmlCat = '', htmlHist = '';
    banco.usuarios.forEach(function (u) {
        const bloq = u.id === usuarioAtual.id ? 'disabled' : '';
        htmlUsu += `<tr><td><strong>${u.nome}</strong></td><td>${u.email}</td><td>${u.telefone || '-'}</td><td>${u.cargo}</td><td><button type="button" class="botao azul" data-acao="editar-usuario" data-id="${u.id}">Editar</button> <button type="button" class="botao vermelho" data-acao="excluir-usuario" data-id="${u.id}" ${bloq}>Excluir</button></td></tr>`;
    });
    banco.categorias.forEach(function (c) {
        htmlCat += `<li>${c.nome} <button type="button" class="botao vermelho" data-acao="excluir-categoria" data-id="${c.id}">X</button></li>`;
    });
    banco.historico_login.slice().reverse().forEach(function (h) {
        const u = buscarPorId(banco.usuarios, h.usuario_id);
        htmlHist += `<tr><td>${u ? u.nome : '-'}</td><td>${u ? u.cargo : '-'}</td><td>${h.logou_em}</td></tr>`;
    });

    pegar('#tabelaUsuarios').innerHTML = htmlUsu;
    pegar('#listaCategorias').innerHTML = htmlCat;
    pegar('#tabelaHistorico').innerHTML = htmlHist;
}

function abrirModalUsuario(id) {
    pegar('#formUsuario').reset();
    pegar('#erroUsuario').classList.add('escondido');
    let cargosHtml = '';
    Object.keys(PERMISSOES).forEach(function (c) { cargosHtml += `<option value="${c}">${c}</option>`; });
    pegar('#usuCargo').innerHTML = cargosHtml;

    const u = id ? buscarPorId(banco.usuarios, id) : null;
    pegar('#usuId').value = u ? u.id : '';
    if (u) {
        pegar('#usuNome').value = u.nome;
        pegar('#usuEmail').value = u.email;
        pegar('#usuTelefone').value = u.telefone || '';
        pegar('#usuCargo').value = u.cargo;
    }
    pegar('#modalUsuario').classList.remove('escondido');
}

// 5. EVENTOS DE CLIQUE E ENVIO DE FORMULÁRIOS
document.addEventListener('click', function (evento) {
    const el = evento.target;
    if (el.classList.contains('botao-cargo')) { pegar('#loginEmail').value = el.dataset.email; pegar('#loginSenha').value = '123456'; }
    if (el.dataset.ir) irPara(el.dataset.ir);
    if (el.id === 'btnSair') { localStorage.removeItem('stockcontrol_usuario'); usuarioAtual = null; verificarLogin(); }
    if (el.dataset.filtro) { filtroProduto = el.dataset.filtro; carregarProdutos(); }
    if (el.dataset.etapa) { etapaSeparacao = el.dataset.etapa; carregarSeparacao(); }

    const acao = el.dataset.acao;
    const id = Number(el.dataset.id);
    if (acao === 'editar-produto') abrirModalProduto(id);
    if (acao === 'separar-pedido') separarPedido(id);
    if (acao === 'ir-volumes' && podeAcessar('separacao')) { etapaSeparacao = 'separado'; irPara('separacao'); }
    if (acao === 'salvar-volumes') {
        const vol = Number(pegar('#vol-' + id).value);
        const ped = buscarPorId(banco.pedidos, id);
        if (ped && vol >= 1) {
            ped.volumes = vol;
            if (ped.status === 'separado') etapaSeparacao = ped.status = 'pronto_envio';
            salvarBanco(); carregarSeparacao(); mostrarAviso('Volumes salvos!');
        }
    }
    if (acao === 'remover-item' && confirm('Remover este item do pedido?')) {
        const item = buscarPorId(banco.pedido_itens, id);
        banco.pedido_itens = banco.pedido_itens.filter(function (i) { return i.id !== id; });
        if (banco.pedido_itens.filter(function (i) { return i.pedido_id === item.pedido_id; }).length === 0) {
            banco.pedidos = banco.pedidos.filter(function (p) { return p.id !== item.pedido_id; });
        }
        salvarBanco(); carregarSeparacao();
    }
    if (acao === 'enviar-pedido' && confirm('Confirmar envio deste pedido?')) {
        buscarPorId(banco.pedidos, id).status = 'enviado';
        salvarBanco(); carregarExpedicao(); mostrarAviso('Pedido enviado!');
    }
    if (acao === 'editar-usuario') abrirModalUsuario(id);
    if (acao === 'excluir-usuario' && confirm('Deseja excluir este usuário?')) {
        banco.usuarios = banco.usuarios.filter(function (u) { return u.id !== id; });
        salvarBanco(); carregarConfiguracoes();
    }
    if (acao === 'excluir-categoria' && confirm('Remover esta categoria?')) {
        banco.categorias = banco.categorias.filter(function (c) { return c.id !== id; });
        salvarBanco(); carregarConfiguracoes();
    }
});

pegar('#btnVerSenha').addEventListener('click', function () {
    pegar('#loginSenha').type = pegar('#loginSenha').type === 'password' ? 'text' : 'password';
});
pegar('#btnTema').addEventListener('click', function () {
    document.body.classList.toggle('claro');
    localStorage.setItem('tema', document.body.classList.contains('claro') ? 'claro' : 'escuro');
});
pegar('#btnAbrirMenu').addEventListener('click', function () { pegar('#menuLateral').classList.toggle('aberto'); });
pegar('#btnLogo').addEventListener('click', function () { irPara('inicio'); });
pegar('#cartaoBaixoEstoque').addEventListener('click', function () { if (podeAcessar('cadastros')) { filtroProduto = 'baixo'; irPara('cadastros'); } });
pegar('#buscaProduto').addEventListener('input', carregarProdutos);
pegar('#buscaSeparacao').addEventListener('input', carregarSeparacao);
pegar('#btnNovoProduto').addEventListener('click', function () { abrirModalProduto(0); });
pegar('#btnFecharProd').addEventListener('click', function () { pegar('#modalProduto').classList.add('escondido'); });
pegar('#btnRascunhoProd').addEventListener('click', function () { salvarProduto('rascunho'); });
pegar('#btnNovoUsuario').addEventListener('click', function () { abrirModalUsuario(0); });
pegar('#btnFecharUsu').addEventListener('click', function () { pegar('#modalUsuario').classList.add('escondido'); });

pegar('#prodFoto').addEventListener('change', function (e) {
    if (!e.target.files[0]) return;
    const leitor = new FileReader();
    leitor.onload = function () { fotoProdutoTemp = leitor.result; };
    leitor.readAsDataURL(e.target.files[0]);
});

pegar('#btnExcluirProd').addEventListener('click', function () {
    const id = Number(pegar('#prodId').value);
    if (id && confirm('Excluir este produto do estoque?')) {
        banco.produtos = banco.produtos.filter(function (p) { return p.id !== id; });
        salvarBanco(); pegar('#modalProduto').classList.add('escondido'); carregarProdutos(); mostrarAviso('Produto excluído.');
    }
});

pegar('#btnResetar').addEventListener('click', function () {
    if (confirm('Restaurar todos os dados para o exemplo inicial?')) {
        banco = criarDadosIniciais(); salvarBanco(); carregarConfiguracoes(); mostrarAviso('Dados restaurados!');
    }
});

pegar('#formLogin').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = pegar('#loginEmail').value.trim().toLowerCase();
    const senha = pegar('#loginSenha').value;
    let achado = null;
    banco.usuarios.forEach(function (u) { if (u.email.toLowerCase() === email && u.senha === senha) achado = u; });

    if (!achado) { pegar('#erroLogin').textContent = 'E-mail ou senha incorretos.'; return pegar('#erroLogin').classList.remove('escondido'); }
    pegar('#erroLogin').classList.add('escondido');
    if (pegar('#loginLembrar').checked) localStorage.setItem('lembrar_email', achado.email); else localStorage.removeItem('lembrar_email');

    banco.historico_login.push({ id: gerarId('historico'), usuario_id: achado.id, logou_em: agoraTexto() });
    salvarBanco();
    usuarioAtual = { id: achado.id, nome: achado.nome, email: achado.email, cargo: achado.cargo };
    localStorage.setItem('stockcontrol_usuario', JSON.stringify(usuarioAtual));
    verificarLogin();
});

pegar('#formBuscaInicio').addEventListener('submit', function (e) {
    e.preventDefault();
    const texto = pegar('#campoBuscaInicio').value;
    if (podeAcessar('cadastros')) { pegar('#buscaProduto').value = texto; irPara('cadastros'); }
    else if (podeAcessar('separacao')) { pegar('#buscaSeparacao').value = texto; irPara('separacao'); }
});

pegar('#formProduto').addEventListener('submit', function (e) { e.preventDefault(); salvarProduto('publicado'); });

pegar('#formVenda').addEventListener('submit', function (e) {
    e.preventDefault();
    const numero = pegar('#vendaNumero').value.trim();
    if (banco.pedidos.filter(function (p) { return p.numero === numero; }).length > 0) {
        pegar('#erroVenda').textContent = 'Já existe um pedido com este número.';
        return pegar('#erroVenda').classList.remove('escondido');
    }
    pegar('#erroVenda').classList.add('escondido');
    const novoId = gerarId('pedidos');
    banco.pedidos.push({ id: novoId, numero: numero, destinatario: pegar('#vendaCliente').value.trim(), transportadora: pegar('#vendaTransp').value.trim(), data_emissao: pegar('#vendaData').value, volumes: null, status: 'em_separacao' });
    banco.pedido_itens.push({ id: gerarId('pedido_itens'), pedido_id: novoId, produto_id: Number(pegar('#vendaProduto').value), quantidade: Number(pegar('#vendaQtd').value) });
    salvarBanco(); pegar('#formVenda').reset(); pegar('#vendaTransp').value = 'Correio'; pegar('#vendaQtd').value = 1; carregarVendas(); mostrarAviso('Pedido criado!');
});

pegar('#formNome').addEventListener('submit', function (e) {
    e.preventDefault();
    const novoNome = pegar('#campoMeuNome').value.trim();
    const usu = buscarPorId(banco.usuarios, usuarioAtual.id);
    if (usu && novoNome) {
        usu.nome = novoNome; usuarioAtual.nome = novoNome; salvarBanco();
        localStorage.setItem('stockcontrol_usuario', JSON.stringify(usuarioAtual));
        pegar('#usuarioTopo').textContent = usuarioAtual.nome + ' (' + usuarioAtual.cargo + ')';
        mostrarAviso('Nome atualizado!');
    }
});

pegar('#formSenha').addEventListener('submit', function (e) {
    e.preventDefault();
    const usu = buscarPorId(banco.usuarios, usuarioAtual.id);
    if (!usu || usu.senha !== pegar('#senhaAtual').value) return alert('Senha atual incorreta.');
    if (pegar('#senhaNova').value !== pegar('#senhaConfirmar').value) return alert('A confirmação não confere.');
    usu.senha = pegar('#senhaNova').value; salvarBanco(); pegar('#formSenha').reset(); mostrarAviso('Senha alterada!');
});

pegar('#formUsuario').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = Number(pegar('#usuId').value || 0);
    const senha = pegar('#usuSenha').value;
    if (!id && senha.length < 6) { pegar('#erroUsuario').textContent = 'Senha mínima de 6 caracteres.'; return pegar('#erroUsuario').classList.remove('escondido'); }

    const existente = id ? buscarPorId(banco.usuarios, id) : null;
    if (existente) {
        existente.nome = pegar('#usuNome').value.trim();
        existente.email = pegar('#usuEmail').value.trim();
        existente.telefone = pegar('#usuTelefone').value.trim();
        existente.cargo = pegar('#usuCargo').value;
        if (senha.length >= 6) existente.senha = senha;
    } else {
        banco.usuarios.push({ id: gerarId('usuarios'), nome: pegar('#usuNome').value.trim(), email: pegar('#usuEmail').value.trim(), telefone: pegar('#usuTelefone').value.trim(), cargo: pegar('#usuCargo').value, senha: senha });
    }
    salvarBanco(); pegar('#modalUsuario').classList.add('escondido'); carregarConfiguracoes(); mostrarAviso('Usuário salvo!');
});

pegar('#formCategoria').addEventListener('submit', function (e) {
    e.preventDefault();
    const nome = pegar('#novaCategoria').value.trim();
    if (!nome) return;
    banco.categorias.push({ id: gerarId('categorias'), nome: nome });
    salvarBanco(); pegar('#formCategoria').reset(); carregarConfiguracoes(); mostrarAviso('Categoria adicionada!');
});

verificarLogin();
