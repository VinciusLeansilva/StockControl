/* ==================== 1. CONSTANTES E DADOS INICIAIS ==================== */
const CHAVE_BANCO = 'stockcontrol_db_v2';
const CHAVE_SESSAO = 'stockcontrol_usuario';
const CHAVE_TEMA = 'tema';

const PERMISSOES = {
    Gerente:    ['vendas', 'cadastros', 'separacao', 'expedicao', 'suporte', 'admin'],
    Supervisor: ['vendas', 'cadastros', 'separacao', 'expedicao', 'suporte'],
    Estoquista: ['cadastros', 'separacao', 'expedicao', 'suporte'],
    Vendedor:   ['vendas', 'suporte'],
    Assistente: ['separacao', 'expedicao', 'suporte']
};

const STATUS_PEDIDO = {
    em_separacao: 'aguardando separação',
    separado:     'separado',
    pronto_envio: 'pronto para envio',
    enviado:      'enviado'
};

const TITULOS = {
    inicio:        'Painel Inicial',
    vendas:        'Vendas',
    cadastros:     'Produtos e Estoque',
    separacao:     'Separação de Pedidos',
    expedicao:     'Expedição',
    configuracoes: 'Configurações',
    suporte:       'Suporte'
};

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function dadosIniciais() {
    const agora = Date.now();
    const hora = 3600 * 1000;
    const hoje = new Date().toISOString().slice(0, 10);

    return {
        seq: { usuarios: 5, categorias: 6, produtos: 7, movimentacoes: 5, pedidos: 2, pedido_itens: 2, historico: 5 },
        usuarios: [
            { id: 1, nome: 'Felipe',  email: 'estoquista@gmail.com', telefone: '(47) 99999-0001', senha: '123456', cargo: 'Estoquista' },
            { id: 2, nome: 'Vitor',   email: 'assistente@gmail.com', telefone: '(47) 99999-0002', senha: '123456', cargo: 'Assistente' },
            { id: 3, nome: 'Gustavo', email: 'gerente@gmail.com',    telefone: '(47) 99999-0003', senha: '123456', cargo: 'Gerente' },
            { id: 4, nome: 'João',    email: 'supervisor@gmail.com', telefone: '(47) 99999-0004', senha: '123456', cargo: 'Supervisor' },
            { id: 5, nome: 'Maria',   email: 'vendedor@gmail.com',   telefone: '(47) 99999-0005', senha: '123456', cargo: 'Vendedor' }
        ],
        historico_login: [
            { id: 1, usuario_id: 1, logou_em: `${hoje}T14:23:00` },
            { id: 2, usuario_id: 2, logou_em: `${hoje}T12:45:00` },
            { id: 3, usuario_id: 3, logou_em: `${hoje}T10:20:00` },
            { id: 4, usuario_id: 4, logou_em: `${hoje}T09:06:00` },
            { id: 5, usuario_id: 5, logou_em: `${hoje}T08:06:00` }
        ],
        categorias: [
            { id: 1, nome: 'Dispositivos e Wearables' },
            { id: 2, nome: 'Periféricos e Acessórios' },
            { id: 3, nome: 'Componentes e Peças' },
            { id: 4, nome: 'Casa Inteligente' },
            { id: 5, nome: 'Serviços especializados' },
            { id: 6, nome: 'Máquina de lavar' }
        ],
        produtos: [
            { id: 1, nome: 'Tampa Móvel de Vidro da Lavadora Brastemp', sku: 'W11225557', preco: 287.99, estoque: 36, estoque_minimo: 5, promo_dia: '', promo_preco: null, cod_barras: '7891129255571', fornecedor: 'Whirlpool S.A.', plataforma: 'Mercado Livre', breve_descricao: 'Tampa móvel superior temperada para reposição.', descricao: 'Marca: Brastemp / Whirlpool\nModelos: BWK12A, BWK13A, BWK14A', localizacao: 'Matriz - A 21 Caixa 5 / Filial C22', imagem: '', categoria_id: 6, status: 'publicado' },
            { id: 2, nome: 'Filtro Secadora Brastemp', sku: '326043145', preco: 64.90, estoque: 12, estoque_minimo: 5, promo_dia: '', promo_preco: null, cod_barras: '7891129000011', fornecedor: 'Whirlpool S.A.', plataforma: 'Mercado Livre', breve_descricao: 'Filtro de fiapos para secadoras.', descricao: '', localizacao: 'Matriz - B 03 Caixa 2', imagem: '', categoria_id: 3, status: 'publicado' },
            { id: 3, nome: 'Válvula Lavadora Brastemp', sku: 'W11245250', preco: 49.99, estoque: 3, estoque_minimo: 5, promo_dia: '', promo_preco: null, cod_barras: '7891129000028', fornecedor: 'Whirlpool S.A.', plataforma: 'Shopee', breve_descricao: 'Válvula de entrada de água.', descricao: '', localizacao: 'Matriz - B 07 Caixa 1', imagem: '', categoria_id: 6, status: 'publicado' },
            { id: 4, nome: 'Tampa Brastemp Bwg11', sku: 'W10512610', preco: 239.90, estoque: 8, estoque_minimo: 5, promo_dia: '', promo_preco: null, cod_barras: '7891129000035', fornecedor: 'Whirlpool S.A.', plataforma: 'Mercado Livre', breve_descricao: 'Tampa para lavadora modelo BWG11.', descricao: '', localizacao: 'Filial - C 22', imagem: '', categoria_id: 6, status: 'publicado' },
            { id: 5, nome: 'Teclado Mecânico RGB', sku: 'TEC-RGB-01', preco: 349.90, estoque: 50, estoque_minimo: 10, promo_dia: '', promo_preco: null, cod_barras: '7890000000011', fornecedor: 'TechParts Ltda', plataforma: 'Loja própria', breve_descricao: 'Teclado mecânico RGB.', descricao: '', localizacao: 'Matriz - D 01', imagem: '', categoria_id: 2, status: 'publicado' },
            { id: 6, nome: 'Mouse Gamer Pro', sku: 'MOU-PRO-01', preco: 159.90, estoque: 4, estoque_minimo: 10, promo_dia: '', promo_preco: null, cod_barras: '7890000000028', fornecedor: 'TechParts Ltda', plataforma: 'Loja própria', breve_descricao: 'Mouse gamer 16000 DPI.', descricao: '', localizacao: 'Matriz - D 02', imagem: '', categoria_id: 2, status: 'publicado' },
            { id: 7, nome: 'Headset Bluetooth', sku: 'HEA-BT-01', preco: 219.90, estoque: 2, estoque_minimo: 5, promo_dia: '', promo_preco: null, cod_barras: '7890000000035', fornecedor: 'TechParts Ltda', plataforma: 'Amazon', breve_descricao: 'Headset sem fio com microfone.', descricao: '', localizacao: 'Matriz - D 03', imagem: '', categoria_id: 1, status: 'rascunho' }
        ],
        movimentacoes: [
            { id: 1, produto_id: 5, tipo: 'entrada', quantidade: 50, usuario_id: 3, criado_em: new Date(agora - 1 * hora).toISOString() },
            { id: 2, produto_id: 6, tipo: 'saida',   quantidade: 15, usuario_id: 3, criado_em: new Date(agora - 2 * hora).toISOString() },
            { id: 3, produto_id: 1, tipo: 'entrada', quantidade: 20, usuario_id: 4, criado_em: new Date(agora - 3 * hora).toISOString() },
            { id: 4, produto_id: 7, tipo: 'saida',   quantidade: 10, usuario_id: 5, criado_em: new Date(agora - 24 * hora).toISOString() },
            { id: 5, produto_id: 4, tipo: 'entrada', quantidade: 5,  usuario_id: 3, criado_em: new Date(agora - 24 * hora).toISOString() }
        ],
        pedidos: [
            { id: 1, numero: '1385', destinatario: 'Havan.SA', transportadora: 'Correio', data_emissao: '2026-05-29', volumes: null, status: 'em_separacao', criado_em: new Date(agora - 3 * hora).toISOString() },
            { id: 2, numero: '1351', destinatario: 'Havan.SA', transportadora: 'Correio', data_emissao: '2026-06-09', volumes: null, status: 'em_separacao', criado_em: new Date(agora - 1 * hora).toISOString() }
        ],
        pedido_itens: [
            { id: 1, pedido_id: 1, produto_id: 1, quantidade: 15 },
            { id: 2, pedido_id: 2, produto_id: 1, quantidade: 10 }
        ]
    };
}

/* ==================== 2. ESTADO E PERSISTÊNCIA ==================== */
let db = carregarBanco();
let sessao = carregarJSON(CHAVE_SESSAO);
let secaoAtiva = 'inicio';
let abaProduto = 'publicado';
let abaSeparacao = 'em_separacao';
let imagemProdutoTemp = '';
let acaoConfirmada = null;

function carregarJSON(chave) {
    try { return JSON.parse(localStorage.getItem(chave)); } catch { return null; }
}

function carregarBanco() {
    const salvo = carregarJSON(CHAVE_BANCO);
    if (salvo && Array.isArray(salvo.produtos)) return salvo;
    const inicial = dadosIniciais();
    localStorage.setItem(CHAVE_BANCO, JSON.stringify(inicial));
    return inicial;
}

function salvarBanco() {
    try {
        localStorage.setItem(CHAVE_BANCO, JSON.stringify(db));
    } catch {
        notificar('Limite de armazenamento do navegador atingido.', 'erro');
    }
}

function proximoId(tabela) {
    db.seq[tabela] = (db.seq[tabela] || 0) + 1;
    return db.seq[tabela];
}

function salvarSessao(usuario) {
    sessao = { id: usuario.id, nome: usuario.nome, email: usuario.email, cargo: usuario.cargo };
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
}

function pode(permissao) {
    return Boolean(sessao && (PERMISSOES[sessao.cargo] || []).includes(permissao));
}

function registrarMovimentacao(produtoId, tipo, quantidade) {
    db.movimentacoes.push({
        id: proximoId('movimentacoes'),
        produto_id: produtoId,
        tipo,
        quantidade,
        usuario_id: sessao?.id || null,
        criado_em: new Date().toISOString()
    });
}

/* ==================== 3. UTILITÁRIOS DE UI E FORMATAÇÃO ==================== */
function escapar(valor) {
    const el = document.createElement('span');
    el.textContent = valor ?? '';
    return el.innerHTML;
}

function moeda(valor) {
    return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function dataBR(str, comHora = false) {
    if (!str) return '—';
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
        const [a, m, d] = str.split('-');
        return `${d}/${m}/${a}`;
    }
    const dt = new Date(str);
    if (Number.isNaN(dt.getTime())) return str;
    return comHora
        ? `${dt.toLocaleDateString('pt-BR')} ${dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
        : dt.toLocaleDateString('pt-BR');
}

function notificar(mensagem, tipo = 'sucesso') {
    const toast = document.createElement('output');
    toast.className = `toast ${tipo === 'erro' ? 'toast-erro' : ''}`;
    toast.textContent = mensagem;
    $('#toastContainer').appendChild(toast);
    setTimeout(() => toast.remove(), 3800);
}

function confirmar(pergunta, callback) {
    $('#textoConfirmar').textContent = pergunta;
    acaoConfirmada = callback;
    $('#modalConfirmar').showModal();
}

function aplicarTema(tema) {
    const escolha = tema === 'claro' ? 'claro' : 'escuro';
    document.documentElement.dataset.theme = escolha;
    localStorage.setItem(CHAVE_TEMA, escolha);
    $('#chkTema').checked = escolha === 'escuro';
}

/* ==================== 4. AUTENTICAÇÃO E NAVEGAÇÃO ==================== */
function atualizarVisaoAutenticacao() {
    const logado = Boolean(sessao);
    $('#telaLogin').hidden = logado;
    $('#app').hidden = !logado;

    if (!logado) {
        const salvo = localStorage.getItem('lembrar_email') || '';
        $('#loginEmail').value = salvo;
        $('#loginLembrar').checked = Boolean(salvo);
        $('#loginSenha').value = '';
        return;
    }

    $('#infoUsuario').textContent = `${sessao.nome} • ${sessao.cargo}`;
    montarMenu();
    navegarPara('inicio');
}

function montarMenu() {
    const itens = [
        ['inicio',    'Painel Inicial', null],
        ['vendas',    'Vendas',         'vendas'],
        ['cadastros', 'Cadastros',      'cadastros'],
        ['separacao', 'Separação',      'separacao'],
        ['expedicao', 'Expedição',      'expedicao'],
        ['suporte',   'Suporte',        'suporte']
    ];

    const botoes = itens
        .filter(([, , perm]) => !perm || pode(perm))
        .map(([id, rotulo]) => `<button type="button" data-ir="${id}">${rotulo}</button>`)
        .join('');

    $('#menuPrincipal').innerHTML = `
        ${botoes}
        <hr>
        <button type="button" data-ir="configuracoes">Configurações</button>
        <button type="button" id="btnSair">Sair</button>
    `;
}

function navegarPara(secao) {
    const permissoesSecao = { vendas: 'vendas', cadastros: 'cadastros', separacao: 'separacao', expedicao: 'expedicao', suporte: 'suporte' };
    if (permissoesSecao[secao] && !pode(permissoesSecao[secao])) {
        notificar('Seu cargo não possui acesso a esta área.', 'erro');
        return;
    }

    secaoAtiva = secao;
    $$('[data-secao]').forEach((el) => { el.hidden = el.dataset.secao !== secao; });
    $$('#menuPrincipal [data-ir]').forEach((btn) => btn.classList.toggle('ativo', btn.dataset.ir === secao));
    $('#tituloTopo').textContent = TITULOS[secao] || 'StockControl';
    $('#sidebar').classList.remove('aberta');

    const renderizadores = {
        inicio:        renderizarInicio,
        cadastros:     renderizarProdutos,
        vendas:        renderizarVendas,
        separacao:     renderizarSeparacao,
        expedicao:     renderizarExpedicao,
        configuracoes: renderizarConfiguracoes
    };
    renderizadores[secao]?.();
}

/* ==================== 5. PAINEL INICIAL ==================== */
function renderizarInicio() {
    $('#boasVindas').textContent = `Bem-vindo, ${sessao.nome}!`;

    const totalItens = db.produtos.reduce((acc, p) => acc + Number(p.estoque || 0), 0);
    const baixoEstoque = db.produtos.filter((p) => Number(p.estoque) <= Number(p.estoque_minimo)).length;
    const pedidosAtivos = db.pedidos.filter((p) => p.status !== 'enviado').length;

    $('#numTotalItens').textContent = totalItens.toLocaleString('pt-BR');
    $('#seloTotalProdutos').textContent = `${db.produtos.length} produtos cadastrados`;
    $('#numBaixoEstoque').textContent = baixoEstoque;
    $('#numPedidosAtivos').textContent = pedidosAtivos;

    const ultimas = [...db.movimentacoes]
        .sort((a, b) => new Date(b.criado_em) - new Date(a.criado_em))
        .slice(0, 6);

    if (!ultimas.length) {
        $('#tbMovimentacoes').innerHTML = '<tr><td colspan="5" class="vazio">Nenhuma movimentação registrada.</td></tr>';
        return;
    }

    $('#tbMovimentacoes').innerHTML = ultimas.map((m) => {
        const prod = db.produtos.find((p) => p.id === m.produto_id);
        const usu = db.usuarios.find((u) => u.id === m.usuario_id);
        const entrada = m.tipo === 'entrada';
        return `
            <tr>
                <td data-rotulo="Data/Hora">${dataBR(m.criado_em, true)}</td>
                <td data-rotulo="Tipo"><span class="selo ${entrada ? 'selo-verde' : 'selo-azul'}">${entrada ? '↓ Entrada' : '↑ Saída'}</span></td>
                <td data-rotulo="Produto">${escapar(prod?.nome || '—')}</td>
                <td data-rotulo="Quantidade" class="${entrada ? 'txt-verde' : 'txt-vermelho'}">${entrada ? '+' : '-'}${m.quantidade} un.</td>
                <td data-rotulo="Usuário">${escapar(usu?.nome || '—')}</td>
            </tr>
        `;
    }).join('');
}

/* ==================== 6. PRODUTOS, ESTOQUE E LOCALIZAÇÃO ==================== */
function renderizarProdutos() {
    $$('#abasProdutos [data-aba-prod]').forEach((b) => b.classList.toggle('ativo', b.dataset.abaProd === abaProduto));

    const termo = $('#buscaProduto').value.trim().toLowerCase();
    const filtrados = db.produtos
        .filter((p) => {
            if (abaProduto === 'baixo') return Number(p.estoque) <= Number(p.estoque_minimo);
            if (abaProduto === 'local') return true;
            return p.status === abaProduto;
        })
        .filter((p) => !termo || [p.nome, p.sku, p.cod_barras, p.localizacao].some((v) => (v || '').toLowerCase().includes(termo)))
        .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

    if (!filtrados.length) {
        $('#tbProdutos').innerHTML = '<tr><td colspan="7" class="vazio">Nenhum produto encontrado para este filtro.</td></tr>';
        return;
    }

    $('#tbProdutos').innerHTML = filtrados.map((p) => {
        const cat = db.categorias.find((c) => c.id === p.categoria_id);
        const baixo = Number(p.estoque) <= Number(p.estoque_minimo);
        return `
            <tr>
                <td data-rotulo="Produto">
                    <span class="celula-prod">
                        ${p.imagem ? `<img src="${p.imagem}" class="miniatura" alt="">` : ''}
                        <span>
                            <strong>${escapar(p.nome)}</strong>
                            ${p.status === 'rascunho' ? ' <span class="selo selo-laranja">Rascunho</span>' : ''}
                        </span>
                    </span>
                </td>
                <td data-rotulo="SKU / Barras">${escapar(p.sku)}<br><span class="txt-suave">${escapar(p.cod_barras || '')}</span></td>
                <td data-rotulo="Categoria">${escapar(cat?.nome || '—')}</td>
                <td data-rotulo="Localização"><strong>${escapar(p.localizacao || 'Não informado')}</strong></td>
                <td data-rotulo="Preço">
                    ${moeda(p.preco)}
                    ${p.promo_preco ? `<br><small class="txt-verde">Promo: ${moeda(p.promo_preco)}</small>` : ''}
                </td>
                <td data-rotulo="Estoque" class="${baixo ? 'txt-vermelho' : ''}">${p.estoque} un.</td>
                <td data-rotulo="Ação"><button type="button" class="btn btn-contorno btn-pequeno" data-editar-prod="${p.id}">Editar</button></td>
            </tr>
        `;
    }).join('');
}

function abrirModalProduto(id = 0) {
    const form = $('#formProduto');
    form.reset();
    $('#errosProduto').hidden = true;
    $('#campoImagem').value = '';

    const cats = [...db.categorias].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    form.elements.categoria_id.innerHTML = '<option value="">— Nenhuma —</option>' +
        cats.map((c) => `<option value="${c.id}">${escapar(c.nome)}</option>`).join('');

    const prod = db.produtos.find((p) => p.id === Number(id));
    $('#tituloModalProduto').textContent = prod ? 'Editar Produto' : 'Novo Produto';
    $('#btnExcluirProduto').hidden = !prod;
    form.elements.id.value = prod ? prod.id : '';

    if (prod) {
        const campos = ['nome', 'sku', 'preco', 'estoque', 'estoque_minimo', 'localizacao', 'cod_barras', 'fornecedor', 'plataforma', 'promo_dia', 'breve_descricao', 'descricao'];
        campos.forEach((c) => { form.elements[c].value = prod[c] ?? ''; });
        form.elements.promo_preco.value = prod.promo_preco ?? '';
        form.elements.categoria_id.value = prod.categoria_id || '';
        imagemProdutoTemp = prod.imagem || '';
    } else {
        imagemProdutoTemp = '';
    }

    atualizarPreviewImagem();
    $('#modalProduto').showModal();
}

function atualizarPreviewImagem() {
    const temImg = Boolean(imagemProdutoTemp);
    $('#boxPreview').hidden = !temImg;
    if (temImg) $('#previewImagem').src = imagemProdutoTemp;
}

function redimensionarImagem(arquivo) {
    return new Promise((resolve, reject) => {
        if (!arquivo.type.startsWith('image/')) return reject(new Error('Selecione uma imagem válida.'));
        const leitor = new FileReader();
        leitor.onload = () => {
            const img = new Image();
            img.onload = () => {
                const max = 420;
                const escala = Math.min(1, max / Math.max(img.width, img.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * escala);
                canvas.height = Math.round(img.height * escala);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', 0.8));
            };
            img.onerror = () => reject(new Error('Erro ao processar imagem.'));
            img.src = leitor.result;
        };
        leitor.readAsDataURL(arquivo);
    });
}

/* ==================== 7. VENDAS ==================== */
function renderizarVendas() {
    const form = $('#formVenda');
    if (!form.elements.data_emissao.value) {
        form.elements.data_emissao.value = new Date().toISOString().slice(0, 10);
    }

    const publicados = db.produtos
        .filter((p) => p.status === 'publicado')
        .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

    form.elements.produto_id.innerHTML = publicados.length
        ? publicados.map((p) => `<option value="${p.id}">${escapar(p.nome)} (${escapar(p.sku)}) — ${p.estoque} un.</option>`).join('')
        : '<option value="">Cadastre um produto publicado primeiro</option>';

    const pedidos = [...db.pedidos].sort((a, b) => b.id - a.id);
    $('#tbVendas').innerHTML = pedidos.length
        ? pedidos.map((p) => `
            <tr>
                <td data-rotulo="Nº Pedido"><strong>#${escapar(p.numero)}</strong></td>
                <td data-rotulo="Destinatário">${escapar(p.destinatario)}</td>
                <td data-rotulo="Data">${dataBR(p.data_emissao)}</td>
                <td data-rotulo="Transportadora">${escapar(p.transportadora)}</td>
                <td data-rotulo="Status"><span class="status status-${p.status}">${STATUS_PEDIDO[p.status]}</span></td>
            </tr>
        `).join('')
        : '<tr><td colspan="5" class="vazio">Nenhum pedido registrado.</td></tr>';
}

/* ==================== 8. SEPARAÇÃO E CONFERÊNCIA ==================== */
function renderizarSeparacao() {
    const etapas = [
        ['em_separacao', 'Em separação'],
        ['separado',     'Separado'],
        ['pronto_envio', 'Pronto para envio']
    ];

    $('#abasSeparacao').innerHTML = etapas.map(([chave, rotulo]) => {
        const qtd = db.pedidos.filter((p) => p.status === chave).length;
        return `<button type="button" data-aba-sep="${chave}" class="${abaSeparacao === chave ? 'ativo' : ''}">${rotulo} (${qtd})</button>`;
    }).join('');

    const termo = $('#buscaSeparacao').value.trim().toLowerCase();
    const pedidos = db.pedidos
        .filter((p) => p.status === abaSeparacao)
        .filter((p) => !termo || p.numero.toLowerCase().includes(termo) || p.destinatario.toLowerCase().includes(termo));

    const container = $('#listaSeparacao');
    if (!pedidos.length) {
        container.innerHTML = '<p class="painel vazio">Nenhum pedido nesta etapa.</p>';
        return;
    }

    container.innerHTML = pedidos.map((ped) => {
        const itens = db.pedido_itens.filter((i) => i.pedido_id === ped.id);
        const emSeparacao = ped.status === 'em_separacao';

        const linhas = itens.map((it) => {
            const prod = db.produtos.find((p) => p.id === it.produto_id) || {};
            const cat = db.categorias.find((c) => c.id === prod.categoria_id);
            return `
                <tr>
                    <td data-rotulo="SKU">${escapar(prod.sku || '—')}</td>
                    <td data-rotulo="Produto">${escapar(prod.nome || '—')}</td>
                    <td data-rotulo="Categoria">${escapar(cat?.nome || '—')}</td>
                    <td data-rotulo="Quantidade">${it.quantidade} un.</td>
                    <td data-rotulo="Localização"><strong>${escapar(prod.localizacao || '—')}</strong></td>
                    <td data-rotulo="Item">
                        <button type="button" class="btn btn-vermelho btn-pequeno" data-remover-item="${it.id}" ${emSeparacao ? '' : 'disabled'}>Remover</button>
                    </td>
                </tr>
            `;
        }).join('');

        return `
            <details class="card-pedido" open>
                <summary>
                    <span><small>Nº Pedido</small><strong>#${escapar(ped.numero)}</strong></span>
                    <span><small>Destinatário</small>${escapar(ped.destinatario)}</span>
                    <span><small>Emissão</small>${dataBR(ped.data_emissao)}</span>
                    <span><small>Transportadora</small>${escapar(ped.transportadora)}</span>
                    <span><span class="status status-${ped.status}">${STATUS_PEDIDO[ped.status]}</span></span>
                </summary>
                <section class="corpo-pedido">
                    <dl class="dados-nota">
                        <section><dt>Destinatário</dt><dd>${escapar(ped.destinatario)}</dd></section>
                        <section><dt>Nota / Pedido</dt><dd>#${escapar(ped.numero)}</dd></section>
                        <section><dt>Data de emissão</dt><dd>${dataBR(ped.data_emissao)}</dd></section>
                        <section><dt>Volumes</dt><dd>${ped.volumes || 'Não informado'}</dd></section>
                    </dl>

                    <section class="tabela-wrap">
                        <table class="tabela">
                            <thead>
                                <tr><th>SKU</th><th>Produto</th><th>Categoria</th><th>Qtd.</th><th>Localização</th><th>Ação</th></tr>
                            </thead>
                            <tbody>${linhas}</tbody>
                        </table>
                    </section>

                    <footer class="acoes-pedido">
                        <button type="button" class="btn btn-verde" data-separar-ped="${ped.id}" ${emSeparacao ? '' : 'disabled'}>
                            📦 Separar pedido (baixar estoque)
                        </button>
                        <form class="form-volumes" data-form-vol="${ped.id}">
                            <input type="number" name="volumes" min="1" placeholder="Volumes" value="${ped.volumes || ''}" aria-label="Volumes" required>
                            <button type="submit" class="btn btn-azul btn-pequeno">Salvar volumes</button>
                        </form>
                    </footer>
                </section>
            </details>
        `;
    }).join('');
}

function separarPedido(pedidoId) {
    const ped = db.pedidos.find((p) => p.id === pedidoId);
    if (!ped || ped.status !== 'em_separacao') return;

    const itens = db.pedido_itens.filter((i) => i.pedido_id === ped.id);
    const semSaldo = itens.find((it) => {
        const prod = db.produtos.find((p) => p.id === it.produto_id);
        return !prod || Number(prod.estoque) < Number(it.quantidade);
    });

    if (semSaldo) {
        const prod = db.produtos.find((p) => p.id === semSaldo.produto_id);
        notificar(`Estoque insuficiente para "${prod?.nome || 'item'}".`, 'erro');
        return;
    }

    itens.forEach((it) => {
        const prod = db.produtos.find((p) => p.id === it.produto_id);
        prod.estoque -= Number(it.quantidade);
        registrarMovimentacao(prod.id, 'saida', Number(it.quantidade));
    });

    ped.status = ped.volumes ? 'pronto_envio' : 'separado';
    abaSeparacao = ped.status;
    salvarBanco();
    notificar(`Pedido #${ped.numero} separado com sucesso.`);
    renderizarSeparacao();
}

/* ==================== 9. EXPEDIÇÃO ==================== */
function renderizarExpedicao() {
    const ordem = { pronto_envio: 1, separado: 2, enviado: 3 };
    const lista = db.pedidos
        .filter((p) => ordem[p.status])
        .sort((a, b) => ordem[a.status] - ordem[b.status]);

    if (!lista.length) {
        $('#tbExpedicao').innerHTML = '<tr><td colspan="6" class="vazio">Nenhum pedido aguardando expedição.</td></tr>';
        return;
    }

    $('#tbExpedicao').innerHTML = lista.map((p) => {
        let acao = '<span class="txt-verde">✔ Enviado</span>';
        if (p.status === 'pronto_envio') {
            acao = `<button type="button" class="btn btn-verde btn-pequeno" data-enviar-ped="${p.id}">Marcar como enviado</button>`;
        } else if (p.status === 'separado') {
            acao = `<button type="button" class="btn btn-cinza btn-pequeno" data-ir-volumes="${p.id}">Informar volumes</button>`;
        }
        return `
            <tr>
                <td data-rotulo="Nº Pedido"><strong>#${escapar(p.numero)}</strong></td>
                <td data-rotulo="Destinatário">${escapar(p.destinatario)}</td>
                <td data-rotulo="Transportadora">${escapar(p.transportadora)}</td>
                <td data-rotulo="Volumes">${p.volumes || '—'}</td>
                <td data-rotulo="Status"><span class="status status-${p.status}">${STATUS_PEDIDO[p.status]}</span></td>
                <td data-rotulo="Ação">${acao}</td>
            </tr>
        `;
    }).join('');
}

/* ==================== 10. CONFIGURAÇÕES E ADMINISTRAÇÃO ==================== */
function renderizarConfiguracoes() {
    $('#perfilNome').value = sessao.nome;
    $('#chkTema').checked = document.documentElement.dataset.theme !== 'claro';

    const admin = pode('admin');
    $('#blocoAdmin').hidden = !admin;
    if (!admin) return;

    // Usuários
    const usuarios = [...db.usuarios].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    $('#tbUsuarios').innerHTML = usuarios.map((u) => `
        <tr>
            <td data-rotulo="Nome"><strong>${escapar(u.nome)}</strong></td>
            <td data-rotulo="E-mail">${escapar(u.email)}</td>
            <td data-rotulo="Telefone">${escapar(u.telefone || '—')}</td>
            <td data-rotulo="Cargo"><span class="selo selo-azul">${escapar(u.cargo)}</span></td>
            <td data-rotulo="Ações">
                <button type="button" class="btn btn-contorno btn-pequeno" data-editar-usu="${u.id}">Editar</button>
                <button type="button" class="btn btn-vermelho btn-pequeno" data-excluir-usu="${u.id}" ${u.id === sessao.id ? 'disabled' : ''}>Excluir</button>
            </td>
        </tr>
    `).join('');

    // Categorias
    const cats = [...db.categorias].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    $('#listaCategorias').innerHTML = cats.length
        ? cats.map((c) => {
            const qtd = db.produtos.filter((p) => p.categoria_id === c.id).length;
            return `<li>${escapar(c.nome)} <small class="txt-suave">(${qtd})</small><button type="button" data-excluir-cat="${c.id}" aria-label="Remover categoria">×</button></li>`;
        }).join('')
        : '<li class="txt-suave">Nenhuma categoria cadastrada.</li>';

    // Histórico
    const hist = [...db.historico_login].sort((a, b) => new Date(b.logou_em) - new Date(a.logou_em)).slice(0, 30);
    $('#tbHistorico').innerHTML = hist.map((h) => {
        const u = db.usuarios.find((x) => x.id === h.usuario_id);
        return `
            <tr>
                <td data-rotulo="Nome">${escapar(u?.nome || '—')}</td>
                <td data-rotulo="Cargo">${escapar(u?.cargo || '—')}</td>
                <td data-rotulo="Data / Hora">${dataBR(h.logou_em, true)}</td>
            </tr>
        `;
    }).join('');
}

function abrirModalUsuario(id = 0) {
    const form = $('#formUsuario');
    form.reset();
    $('#errosUsuario').hidden = true;
    form.elements.cargo.innerHTML = Object.keys(PERMISSOES).map((c) => `<option value="${c}">${c}</option>`).join('');

    const usu = db.usuarios.find((u) => u.id === Number(id));
    $('#tituloModalUsuario').textContent = usu ? 'Editar Usuário' : 'Adicionar Usuário';
    $('#dicaSenhaUsuario').hidden = !usu;
    form.elements.senha.required = !usu;
    form.elements.confirmar.required = !usu;
    form.elements.id.value = usu ? usu.id : '';

    if (usu) {
        form.elements.nome.value = usu.nome;
        form.elements.email.value = usu.email;
        form.elements.telefone.value = usu.telefone || '';
        form.elements.cargo.value = usu.cargo;
    } else {
        form.elements.cargo.value = 'Vendedor';
    }
    $('#modalUsuario').showModal();
}

/* ==================== 11. EVENTOS GLOBAIS E FORMULÁRIOS ==================== */
function iniciarEventos() {
    // Cliques delegados gerais
    document.addEventListener('click', (ev) => {
        const alvo = ev.target;

        const btnDemo = alvo.closest('[data-demo]');
        if (btnDemo) {
            $('#loginEmail').value = btnDemo.dataset.demo;
            $('#loginSenha').value = '123456';
            return;
        }

        const btnOlho = alvo.closest('[data-ver-senha]');
        if (btnOlho) {
            const input = document.getElementById(btnOlho.dataset.verSenha);
            if (input) input.type = input.type === 'password' ? 'text' : 'password';
            return;
        }

        if (alvo.closest('[data-fechar-modal]')) {
            alvo.closest('dialog')?.close();
            return;
        }

        const btnIr = alvo.closest('[data-ir]');
        if (btnIr) {
            navegarPara(btnIr.dataset.ir);
            return;
        }

        if (alvo.closest('#btnSair')) {
            localStorage.removeItem(CHAVE_SESSAO);
            sessao = null;
            atualizarVisaoAutenticacao();
            return;
        }

        // Ações de tabelas e listas
        const editarProd = alvo.closest('[data-editar-prod]');
        if (editarProd) return abrirModalProduto(editarProd.dataset.editarProd);

        const abaProd = alvo.closest('[data-aba-prod]');
        if (abaProd) {
            abaProduto = abaProd.dataset.abaProd;
            return renderizarProdutos();
        }

        const abaSep = alvo.closest('[data-aba-sep]');
        if (abaSep) {
            abaSeparacao = abaSep.dataset.abaSep;
            return renderizarSeparacao();
        }

        const btnSep = alvo.closest('[data-separar-ped]');
        if (btnSep) return separarPedido(Number(btnSep.dataset.separarPed));

        const btnRemItem = alvo.closest('[data-remover-item]');
        if (btnRemItem) {
            const itemId = Number(btnRemItem.dataset.removerItem);
            return confirmar('Remover este item da separação?', () => {
                const item = db.pedido_itens.find((i) => i.id === itemId);
                if (!item) return;
                db.pedido_itens = db.pedido_itens.filter((i) => i.id !== itemId);
                if (!db.pedido_itens.some((i) => i.pedido_id === item.pedido_id)) {
                    db.pedidos = db.pedidos.filter((p) => p.id !== item.pedido_id);
                }
                salvarBanco();
                notificar('Item removido da separação.');
                renderizarSeparacao();
            });
        }

        const btnEnviar = alvo.closest('[data-enviar-ped]');
        if (btnEnviar) {
            const ped = db.pedidos.find((p) => p.id === Number(btnEnviar.dataset.enviarPed));
            if (!ped) return;
            return confirmar(`Confirmar expedição do pedido #${ped.numero}?`, () => {
                ped.status = 'enviado';
                salvarBanco();
                notificar(`Pedido #${ped.numero} enviado!`);
                renderizarExpedicao();
            });
        }

        const btnIrVol = alvo.closest('[data-ir-volumes]');
        if (btnIrVol && pode('separacao')) {
            abaSeparacao = 'separado';
            return navegarPara('separacao');
        }

        const editarUsu = alvo.closest('[data-editar-usu]');
        if (editarUsu) return abrirModalUsuario(editarUsu.dataset.editarUsu);

        const excluirUsu = alvo.closest('[data-excluir-usu]');
        if (excluirUsu) {
            const id = Number(excluirUsu.dataset.excluirUsu);
            const usu = db.usuarios.find((u) => u.id === id);
            if (!usu || id === sessao.id) return;
            return confirmar(`Excluir o usuário "${usu.nome}"?`, () => {
                db.usuarios = db.usuarios.filter((u) => u.id !== id);
                salvarBanco();
                notificar('Usuário removido.');
                renderizarConfiguracoes();
            });
        }

        const excluirCat = alvo.closest('[data-excluir-cat]');
        if (excluirCat) {
            const id = Number(excluirCat.dataset.excluirCat);
            const cat = db.categorias.find((c) => c.id === id);
            if (!cat) return;
            return confirmar(`Remover a categoria "${cat.nome}"?`, () => {
                db.categorias = db.categorias.filter((c) => c.id !== id);
                db.produtos.forEach((p) => { if (p.categoria_id === id) p.categoria_id = null; });
                salvarBanco();
                notificar('Categoria removida.');
                renderizarConfiguracoes();
            });
        }
    });

    // Fechar dialog ao clicar no backdrop
    $$('dialog.modal').forEach((dlg) => {
        dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
    });

    $('#btnConfirmarSim').addEventListener('click', () => {
        $('#modalConfirmar').close();
        if (acaoConfirmada) {
            const fn = acaoConfirmada;
            acaoConfirmada = null;
            fn();
        }
    });

    // Topo e Tema
    $('#btnMenuMobile').addEventListener('click', () => $('#sidebar').classList.toggle('aberta'));
    $('#btnTemaTopo').addEventListener('click', () => {
        aplicarTema(document.documentElement.dataset.theme === 'claro' ? 'escuro' : 'claro');
    });
    $('#chkTema').addEventListener('change', (ev) => aplicarTema(ev.target.checked ? 'escuro' : 'claro'));

    // Login
    $('#formLogin').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const email = $('#loginEmail').value.trim().toLowerCase();
        const senha = $('#loginSenha').value;
        const usu = db.usuarios.find((u) => u.email.toLowerCase() === email && u.senha === senha);

        if (!usu) {
            $('#erroLogin').textContent = 'E-mail ou senha incorretos.';
            $('#erroLogin').hidden = false;
            return;
        }
        $('#erroLogin').hidden = true;

        if ($('#loginLembrar').checked) localStorage.setItem('lembrar_email', usu.email);
        else localStorage.removeItem('lembrar_email');

        db.historico_login.push({ id: proximoId('historico'), usuario_id: usu.id, logou_em: new Date().toISOString() });
        salvarBanco();
        salvarSessao(usu);
        atualizarVisaoAutenticacao();
    });

    // Painel Inicial: pesquisa rápida e atalho estoque baixo
    $('#formPesquisaInicio').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const termo = ev.target.elements.q.value.trim();
        if (pode('cadastros')) {
            abaProduto = 'publicado';
            $('#buscaProduto').value = termo;
            navegarPara('cadastros');
        } else if (pode('separacao')) {
            $('#buscaSeparacao').value = termo;
            navegarPara('separacao');
        }
        ev.target.reset();
    });

    const irBaixoEstoque = () => {
        if (!pode('cadastros')) return;
        abaProduto = 'baixo';
        navegarPara('cadastros');
    };
    $('#cardBaixoEstoque').addEventListener('click', irBaixoEstoque);
    $('#cardBaixoEstoque').addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            irBaixoEstoque();
        }
    });

    // Produtos: busca, upload, salvar e excluir
    $('#buscaProduto').addEventListener('input', renderizarProdutos);
    $('#btnNovoProduto').addEventListener('click', () => abrirModalProduto(0));

    $('#campoImagem').addEventListener('change', async (ev) => {
        const arq = ev.target.files[0];
        if (!arq) return;
        try {
            imagemProdutoTemp = await redimensionarImagem(arq);
            atualizarPreviewImagem();
        } catch (err) {
            notificar(err.message, 'erro');
        }
    });

    $('#btnRemoverImg').addEventListener('click', () => {
        imagemProdutoTemp = '';
        $('#campoImagem').value = '';
        atualizarPreviewImagem();
    });

    $('#formProduto').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const f = ev.target;
        const id = Number(f.elements.id.value || 0);
        const nome = f.elements.nome.value.trim();
        const sku = f.elements.sku.value.trim();
        const preco = Number(String(f.elements.preco.value).replace(',', '.'));
        const estoque = Number(f.elements.estoque.value || 0);
        const promoStr = String(f.elements.promo_preco.value).trim().replace(',', '.');
        const promoPreco = promoStr === '' ? null : Number(promoStr);
        const status = ev.submitter?.dataset.status || 'publicado';

        if (!nome || !sku || Number.isNaN(preco) || preco < 0) {
            $('#errosProduto').textContent = 'Preencha nome, SKU e um preço válido.';
            $('#errosProduto').hidden = false;
            return;
        }
        if (db.produtos.some((p) => p.sku.toLowerCase() === sku.toLowerCase() && p.id !== id)) {
            $('#errosProduto').textContent = 'Já existe outro produto cadastrado com este SKU.';
            $('#errosProduto').hidden = false;
            return;
        }

        const atual = db.produtos.find((p) => p.id === id);
        const estoqueAntigo = atual ? Number(atual.estoque) : 0;

        const registro = {
            id: id || proximoId('produtos'),
            nome,
            sku,
            preco,
            estoque,
            estoque_minimo: Number(f.elements.estoque_minimo.value || 0),
            categoria_id: f.elements.categoria_id.value ? Number(f.elements.categoria_id.value) : null,
            localizacao: f.elements.localizacao.value.trim(),
            cod_barras: f.elements.cod_barras.value.trim(),
            fornecedor: f.elements.fornecedor.value.trim(),
            plataforma: f.elements.plataforma.value.trim(),
            promo_dia: f.elements.promo_dia.value || '',
            promo_preco: Number.isNaN(promoPreco) ? null : promoPreco,
            breve_descricao: f.elements.breve_descricao.value.trim(),
            descricao: f.elements.descricao.value.trim(),
            imagem: imagemProdutoTemp,
            status
        };

        if (atual) Object.assign(atual, registro);
        else db.produtos.push(registro);

        const diff = estoque - estoqueAntigo;
        if (diff !== 0) registrarMovimentacao(registro.id, diff > 0 ? 'entrada' : 'saida', Math.abs(diff));

        salvarBanco();
        $('#modalProduto').close();
        abaProduto = status;
        renderizarProdutos();
        notificar(status === 'rascunho' ? 'Rascunho salvo.' : 'Produto salvo com sucesso.');
    });

    $('#btnExcluirProduto').addEventListener('click', () => {
        const id = Number($('#formProduto').elements.id.value);
        if (!id) return;
        confirmar('Excluir permanentemente este produto do estoque?', () => {
            db.produtos = db.produtos.filter((p) => p.id !== id);
            db.movimentacoes = db.movimentacoes.filter((m) => m.produto_id !== id);
            db.pedido_itens = db.pedido_itens.filter((i) => i.produto_id !== id);
            salvarBanco();
            $('#modalProduto').close();
            renderizarProdutos();
            notificar('Produto excluído.');
        });
    });

    // Vendas
    $('#formVenda').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const f = ev.target;
        const numero = f.elements.numero.value.trim();
        const produtoId = Number(f.elements.produto_id.value);
        const quantidade = Number(f.elements.quantidade.value);

        if (!produtoId) {
            $('#errosVenda').textContent = 'Selecione um produto válido.';
            $('#errosVenda').hidden = false;
            return;
        }
        if (db.pedidos.some((p) => p.numero === numero)) {
            $('#errosVenda').textContent = 'Já existe um pedido com este número.';
            $('#errosVenda').hidden = false;
            return;
        }
        $('#errosVenda').hidden = true;

        const pedidoId = proximoId('pedidos');
        db.pedidos.push({
            id: pedidoId,
            numero,
            destinatario: f.elements.destinatario.value.trim(),
            transportadora: f.elements.transportadora.value.trim(),
            data_emissao: f.elements.data_emissao.value,
            volumes: null,
            status: 'em_separacao',
            criado_em: new Date().toISOString()
        });
        db.pedido_itens.push({ id: proximoId('pedido_itens'), pedido_id: pedidoId, produto_id: produtoId, quantidade });

        salvarBanco();
        f.reset();
        f.elements.transportadora.value = 'Correio';
        f.elements.quantidade.value = 1;
        renderizarVendas();
        notificar(`Pedido #${numero} enviado para separação.`);
    });

    // Separação: filtro e volumes
    $('#buscaSeparacao').addEventListener('input', renderizarSeparacao);
    $('#listaSeparacao').addEventListener('submit', (ev) => {
        const formVol = ev.target.closest('[data-form-vol]');
        if (!formVol) return;
        ev.preventDefault();
        const ped = db.pedidos.find((p) => p.id === Number(formVol.dataset.formVol));
        const vol = Number(formVol.elements.volumes.value);
        if (!ped || vol < 1) return;

        ped.volumes = vol;
        if (ped.status === 'separado') {
            ped.status = 'pronto_envio';
            abaSeparacao = 'pronto_envio';
        }
        salvarBanco();
        notificar(`Volumes do pedido #${ped.numero} atualizados.`);
        renderizarSeparacao();
    });

    // Configurações: nome, senha, resetar banco, usuários e categorias
    $('#formNome').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const novo = $('#perfilNome').value.trim();
        if (!novo) return;
        const usu = db.usuarios.find((u) => u.id === sessao.id);
        if (usu) usu.nome = novo;
        salvarBanco();
        salvarSessao({ ...sessao, nome: novo });
        $('#infoUsuario').textContent = `${sessao.nome} • ${sessao.cargo}`;
        notificar('Nome atualizado.');
    });

    $('#formSenha').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const f = ev.target;
        const usu = db.usuarios.find((u) => u.id === sessao.id);
        if (!usu || usu.senha !== f.elements.atual.value) return notificar('Senha atual incorreta.', 'erro');
        if (f.elements.nova.value !== f.elements.confirmar.value) return notificar('A confirmação não confere.', 'erro');

        usu.senha = f.elements.nova.value;
        salvarBanco();
        f.reset();
        notificar('Senha alterada com sucesso.');
    });

    $('#btnResetarBanco').addEventListener('click', () => {
        confirmar('Restaurar todos os produtos, pedidos e usuários para o estado inicial de demonstração?', () => {
            db = dadosIniciais();
            salvarBanco();
            const meuUsuario = db.usuarios.find((u) => u.id === sessao.id) || db.usuarios[2];
            salvarSessao(meuUsuario);
            $('#infoUsuario').textContent = `${sessao.nome} • ${sessao.cargo}`;
            renderizarConfiguracoes();
            notificar('Dados de demonstração restaurados.');
        });
    });

    $('#btnNovoUsuario').addEventListener('click', () => abrirModalUsuario(0));

    $('#formUsuario').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const f = ev.target;
        const id = Number(f.elements.id.value || 0);
        const nome = f.elements.nome.value.trim();
        const email = f.elements.email.value.trim();
        const telefone = f.elements.telefone.value.trim();
        const cargo = f.elements.cargo.value;
        const senha = f.elements.senha.value;
        const confirmarSenha = f.elements.confirmar.value;

        if (db.usuarios.some((u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== id)) {
            $('#errosUsuario').textContent = 'Este e-mail já está em uso.';
            $('#errosUsuario').hidden = false;
            return;
        }
        if ((!id || senha) && (senha.length < 6 || senha !== confirmarSenha)) {
            $('#errosUsuario').textContent = 'A senha deve ter no mínimo 6 caracteres e coincidir na confirmação.';
            $('#errosUsuario').hidden = false;
            return;
        }

        const existente = db.usuarios.find((u) => u.id === id);
        if (existente) {
            Object.assign(existente, { nome, email, telefone, cargo, ...(senha ? { senha } : {}) });
            if (existente.id === sessao.id) {
                salvarSessao(existente);
                $('#infoUsuario').textContent = `${sessao.nome} • ${sessao.cargo}`;
                montarMenu();
            }
        } else {
            db.usuarios.push({ id: proximoId('usuarios'), nome, email, telefone, cargo, senha });
        }

        salvarBanco();
        $('#modalUsuario').close();
        renderizarConfiguracoes();
        notificar(existente ? 'Usuário atualizado.' : 'Usuário adicionado.');
    });

    $('#formCategoria').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const nome = ev.target.elements.nome.value.trim();
        if (!nome) return;
        if (db.categorias.some((c) => c.nome.toLowerCase() === nome.toLowerCase())) {
            return notificar('Esta categoria já existe.', 'erro');
        }
        db.categorias.push({ id: proximoId('categorias'), nome });
        salvarBanco();
        ev.target.reset();
        renderizarConfiguracoes();
        notificar('Categoria adicionada.');
    });
}

/* ==================== 12. INICIALIZAÇÃO ==================== */
aplicarTema(localStorage.getItem(CHAVE_TEMA) || 'escuro');
iniciarEventos();
atualizarVisaoAutenticacao();
