/* 1. CONSTANTES E SEMENTE DO BANCO */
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

const STATUS_PEDIDO = { em_separacao: 'aguardando separação', separado: 'separado', pronto_envio: 'pronto para envio', enviado: 'enviado' };
const TITULOS = { inicio: 'Painel Inicial', vendas: 'Vendas', cadastros: 'Produtos e Estoque', separacao: 'Separação', expedicao: 'Expedição', configuracoes: 'Configurações', suporte: 'Suporte' };

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function dadosIniciais() {
    const agora = Date.now(), h = 3600000, hoje = new Date().toISOString().slice(0, 10);
    const prod = (id, nome, sku, preco, estoque, estoque_minimo, cod_barras, fornecedor, plataforma, localizacao, categoria_id, breve_descricao, status = 'publicado', descricao = '') => ({
        id, nome, sku, preco, estoque, estoque_minimo, promo_dia: '', promo_preco: null, cod_barras, fornecedor, plataforma, breve_descricao, descricao, localizacao, imagem: '', categoria_id, status
    });

    return {
        seq: { usuarios: 5, categorias: 6, produtos: 7, movimentacoes: 5, pedidos: 2, pedido_itens: 2, historico: 5 },
        usuarios: [
            { id: 1, nome: 'Felipe',  email: 'estoquista@gmail.com', telefone: '(47) 99999-0001', senha: '123456', cargo: 'Estoquista' },
            { id: 2, nome: 'Vitor',   email: 'assistente@gmail.com', telefone: '(47) 99999-0002', senha: '123456', cargo: 'Assistente' },
            { id: 3, nome: 'Gustavo', email: 'gerente@gmail.com',    telefone: '(47) 99999-0003', senha: '123456', cargo: 'Gerente' },
            { id: 4, nome: 'João',    email: 'supervisor@gmail.com', telefone: '(47) 99999-0004', senha: '123456', cargo: 'Supervisor' },
            { id: 5, nome: 'Maria',   email: 'vendedor@gmail.com',   telefone: '(47) 99999-0005', senha: '123456', cargo: 'Vendedor' }
        ],
        historico_login: ['14:23', '12:45', '10:20', '09:06', '08:06'].map((hora, i) => ({ id: i + 1, usuario_id: i + 1, logou_em: `${hoje}T${hora}:00` })),
        categorias: ['Dispositivos e Wearables', 'Periféricos e Acessórios', 'Componentes e Peças', 'Casa Inteligente', 'Serviços especializados', 'Máquina de lavar'].map((nome, i) => ({ id: i + 1, nome })),
        produtos: [
            prod(1, 'Tampa Móvel de Vidro da Lavadora Brastemp', 'W11225557', 287.99, 36, 5, '7891129255571', 'Whirlpool S.A.', 'Mercado Livre', 'Matriz - A 21 Caixa 5 / Filial C22', 6, 'Tampa móvel superior temperada.', 'publicado', 'Marca: Brastemp\nModelos: BWK12A, BWK13A, BWK14A'),
            prod(2, 'Filtro Secadora Brastemp', '326043145', 64.90, 12, 5, '7891129000011', 'Whirlpool S.A.', 'Mercado Livre', 'Matriz - B 03 Caixa 2', 3, 'Filtro de fiapos para secadoras.'),
            prod(3, 'Válvula Lavadora Brastemp', 'W11245250', 49.99, 3, 5, '7891129000028', 'Whirlpool S.A.', 'Shopee', 'Matriz - B 07 Caixa 1', 6, 'Válvula de entrada de água.'),
            prod(4, 'Tampa Brastemp Bwg11', 'W10512610', 239.90, 8, 5, '7891129000035', 'Whirlpool S.A.', 'Mercado Livre', 'Filial - C 22', 6, 'Tampa para modelo BWG11.'),
            prod(5, 'Teclado Mecânico RGB', 'TEC-RGB-01', 349.90, 50, 10, '7890000000011', 'TechParts Ltda', 'Loja própria', 'Matriz - D 01', 2, 'Teclado mecânico RGB.'),
            prod(6, 'Mouse Gamer Pro', 'MOU-PRO-01', 159.90, 4, 10, '7890000000028', 'TechParts Ltda', 'Loja própria', 'Matriz - D 02', 2, 'Mouse gamer 16000 DPI.'),
            prod(7, 'Headset Bluetooth', 'HEA-BT-01', 219.90, 2, 5, '7890000000035', 'TechParts Ltda', 'Amazon', 'Matriz - D 03', 1, 'Headset sem fio com microfone.', 'rascunho')
        ],
        movimentacoes: [
            [1, 5, 'entrada', 50, 3, 1], [2, 6, 'saida', 15, 3, 2], [3, 1, 'entrada', 20, 4, 3], [4, 7, 'saida', 10, 5, 24], [5, 4, 'entrada', 5, 3, 24]
        ].map(([id, produto_id, tipo, quantidade, usuario_id, horas]) => ({ id, produto_id, tipo, quantidade, usuario_id, criado_em: new Date(agora - horas * h).toISOString() })),
        pedidos: [
            { id: 1, numero: '1385', destinatario: 'Havan.SA', transportadora: 'Correio', data_emissao: '2026-05-29', volumes: null, status: 'em_separacao', criado_em: new Date(agora - 3 * h).toISOString() },
            { id: 2, numero: '1351', destinatario: 'Havan.SA', transportadora: 'Correio', data_emissao: '2026-06-09', volumes: null, status: 'em_separacao', criado_em: new Date(agora - h).toISOString() }
        ],
        pedido_itens: [{ id: 1, pedido_id: 1, produto_id: 1, quantidade: 15 }, { id: 2, pedido_id: 2, produto_id: 1, quantidade: 10 }]
    };
}

/* 2. ESTADO, PERSISTÊNCIA E UTILITÁRIOS */
const lerJSON = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
let db = lerJSON(CHAVE_BANCO);
if (!db?.produtos) { db = dadosIniciais(); localStorage.setItem(CHAVE_BANCO, JSON.stringify(db)); }

let sessao = lerJSON(CHAVE_SESSAO);
let abaProduto = 'publicado', abaSeparacao = 'em_separacao', imgTemp = '', acaoConfirmada = null;

const salvarBanco = () => { try { localStorage.setItem(CHAVE_BANCO, JSON.stringify(db)); } catch { notificar('Memória cheia.', 'erro'); } };
const proximoId = (t) => (db.seq[t] = (db.seq[t] || 0) + 1);
const pode = (p) => Boolean(sessao && (PERMISSOES[sessao.cargo] || []).includes(p));
const moeda = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function salvarSessao(u) {
    sessao = { id: u.id, nome: u.nome, email: u.email, cargo: u.cargo };
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
    $('#infoUsuario').textContent = `${sessao.nome} • ${sessao.cargo}`;
}

function registrarMov(produto_id, tipo, quantidade) {
    db.movimentacoes.push({ id: proximoId('movimentacoes'), produto_id, tipo, quantidade, usuario_id: sessao?.id || null, criado_em: new Date().toISOString() });
}

function escapar(v) {
    const el = document.createElement('span');
    el.textContent = v ?? '';
    return el.innerHTML;
}

function dataBR(str, comHora = false) {
    if (!str) return '—';
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str.split('-').reverse().join('/');
    const dt = new Date(str);
    if (Number.isNaN(dt.getTime())) return str;
    return comHora ? `${dt.toLocaleDateString('pt-BR')} ${dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : dt.toLocaleDateString('pt-BR');
}

function preencherTabela(seletor, lista, cols, fn, msg = 'Nenhum registro encontrado.') {
    $(seletor).innerHTML = lista.length ? lista.map(fn).join('') : `<tr><td colspan="${cols}" class="vazio">${msg}</td></tr>`;
}

function mostrarErro(seletor, msg = '') {
    const el = $(seletor);
    el.textContent = msg;
    el.hidden = !msg;
    return Boolean(msg);
}

function notificar(msg, tipo = 'sucesso') {
    const t = document.createElement('output');
    t.className = `toast ${tipo === 'erro' ? 'toast-erro' : ''}`;
    t.textContent = msg;
    $('#toastContainer').appendChild(t);
    setTimeout(() => t.remove(), 3500);
}

function confirmar(pergunta, fn) {
    $('#textoConfirmar').textContent = pergunta;
    acaoConfirmada = fn;
    $('#modalConfirmar').showModal();
}

function aplicarTema(tema) {
    const t = tema === 'claro' ? 'claro' : 'escuro';
    document.documentElement.dataset.theme = t;
    localStorage.setItem(CHAVE_TEMA, t);
    $('#chkTema').checked = t === 'escuro';
}

/* 3. AUTENTICAÇÃO E NAVEGAÇÃO */
function atualizarAutenticacao() {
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
    const links = [['inicio', 'Painel Inicial'], ['vendas', 'Vendas', 'vendas'], ['cadastros', 'Cadastros', 'cadastros'], ['separacao', 'Separação', 'separacao'], ['expedicao', 'Expedição', 'expedicao'], ['suporte', 'Suporte', 'suporte']]
        .filter(([, , p]) => !p || pode(p))
        .map(([id, txt]) => `<button type="button" data-acao="ir" data-secao="${id}">${txt}</button>`).join('');
    $('#menuPrincipal').innerHTML = `${links}<hr><button type="button" data-acao="ir" data-secao="configuracoes">Configurações</button><button type="button" data-acao="sair">Sair</button>`;
}

function navegarPara(secao) {
    if (['vendas', 'cadastros', 'separacao', 'expedicao', 'suporte'].includes(secao) && !pode(secao)) {
        return notificar('Seu cargo não possui permissão para esta área.', 'erro');
    }
    $$('[data-secao]').forEach((s) => { s.hidden = s.dataset.secao !== secao; });
    $$('#menuPrincipal [data-secao]').forEach((b) => b.classList.toggle('ativo', b.dataset.secao === secao));
    $('#tituloTopo').textContent = TITULOS[secao] || 'StockControl';
    $('#sidebar').classList.remove('aberta');
    ({ inicio: renderizarInicio, cadastros: renderizarProdutos, vendas: renderizarVendas, separacao: renderizarSeparacao, expedicao: renderizarExpedicao, configuracoes: renderizarConfig })[secao]?.();
}

/* 4. TELAS E RENDERIZADORES */
function renderizarInicio() {
    $('#boasVindas').textContent = `Bem-vindo, ${sessao.nome}!`;
    $('#numTotalItens').textContent = db.produtos.reduce((s, p) => s + Number(p.estoque || 0), 0).toLocaleString('pt-BR');
    $('#seloTotalProdutos').textContent = `${db.produtos.length} produtos cadastrados`;
    $('#numBaixoEstoque').textContent = db.produtos.filter((p) => Number(p.estoque) <= Number(p.estoque_minimo)).length;
    $('#numPedidosAtivos').textContent = db.pedidos.filter((p) => p.status !== 'enviado').length;

    const ultimas = [...db.movimentacoes].sort((a, b) => new Date(b.criado_em) - new Date(a.criado_em)).slice(0, 6);
    preencherTabela('#tbMovimentacoes', ultimas, 5, (m) => {
        const prod = db.produtos.find((p) => p.id === m.produto_id), usu = db.usuarios.find((u) => u.id === m.usuario_id), ent = m.tipo === 'entrada';
        return `<tr>
            <td data-rotulo="Data/Hora">${dataBR(m.criado_em, true)}</td>
            <td data-rotulo="Tipo"><span class="selo ${ent ? 'selo-verde' : 'selo-azul'}">${ent ? '↓ Entrada' : '↑ Saída'}</span></td>
            <td data-rotulo="Produto">${escapar(prod?.nome || '—')}</td>
            <td data-rotulo="Quantidade" class="${ent ? 'txt-verde' : 'txt-vermelho'}">${ent ? '+' : '-'}${m.quantidade} un.</td>
            <td data-rotulo="Usuário">${escapar(usu?.nome || '—')}</td>
        </tr>`;
    });
}

function renderizarProdutos() {
    $$('#abasProdutos [data-aba]').forEach((b) => b.classList.toggle('ativo', b.dataset.aba === abaProduto));
    const q = $('#buscaProduto').value.trim().toLowerCase();
    const lista = db.produtos
        .filter((p) => abaProduto === 'baixo' ? Number(p.estoque) <= Number(p.estoque_minimo) : abaProduto === 'local' || p.status === abaProduto)
        .filter((p) => !q || [p.nome, p.sku, p.cod_barras, p.localizacao].some((v) => (v || '').toLowerCase().includes(q)))
        .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

    preencherTabela('#tbProdutos', lista, 7, (p) => {
        const cat = db.categorias.find((c) => c.id === p.categoria_id);
        return `<tr>
            <td data-rotulo="Produto"><span class="celula-prod">${p.imagem ? `<img src="${p.imagem}" class="miniatura" alt="">` : ''}<span><strong>${escapar(p.nome)}</strong>${p.status === 'rascunho' ? ' <span class="selo selo-laranja">Rascunho</span>' : ''}</span></span></td>
            <td data-rotulo="SKU / Barras">${escapar(p.sku)}<br><span class="txt-suave">${escapar(p.cod_barras || '')}</span></td>
            <td data-rotulo="Categoria">${escapar(cat?.nome || '—')}</td>
            <td data-rotulo="Localização"><strong>${escapar(p.localizacao || 'Não informado')}</strong></td>
            <td data-rotulo="Preço">${moeda(p.preco)}${p.promo_preco ? `<br><small class="txt-verde">Promo: ${moeda(p.promo_preco)}</small>` : ''}</td>
            <td data-rotulo="Estoque" class="${Number(p.estoque) <= Number(p.estoque_minimo) ? 'txt-vermelho' : ''}">${p.estoque} un.</td>
            <td data-rotulo="Ação"><button type="button" class="btn btn-contorno btn-pequeno" data-acao="edit-prod" data-id="${p.id}">Editar</button></td>
        </tr>`;
    });
}

function abrirModalProduto(id = 0) {
    const f = $('#formProduto'), prod = db.produtos.find((p) => p.id === Number(id));
    f.reset(); mostrarErro('#errosProduto'); $('#campoImagem').value = '';
    f.elements.categoria_id.innerHTML = '<option value="">— Nenhuma —</option>' +
        [...db.categorias].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')).map((c) => `<option value="${c.id}">${escapar(c.nome)}</option>`).join('');

    $('#tituloModalProduto').textContent = prod ? 'Editar Produto' : 'Novo Produto';
    $('#btnExcluirProduto').hidden = !prod;
    f.elements.id.value = prod?.id || '';
    if (prod) {
        ['nome', 'sku', 'preco', 'estoque', 'estoque_minimo', 'localizacao', 'cod_barras', 'fornecedor', 'plataforma', 'promo_dia', 'breve_descricao', 'descricao'].forEach((k) => { f.elements[k].value = prod[k] ?? ''; });
        f.elements.promo_preco.value = prod.promo_preco ?? '';
        f.elements.categoria_id.value = prod.categoria_id || '';
    }
    imgTemp = prod?.imagem || '';
    $('#boxPreview').hidden = !imgTemp;
    if (imgTemp) $('#previewImagem').src = imgTemp;
    $('#modalProduto').showModal();
}

function redimensionarImagem(arq) {
    return new Promise((resolve, reject) => {
        if (!arq.type.startsWith('image/')) return reject(new Error('Envie uma imagem válida.'));
        const r = new FileReader();
        r.onload = () => {
            const img = new Image();
            img.onload = () => {
                const esc = Math.min(1, 420 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
                cv.width = Math.round(img.width * esc); cv.height = Math.round(img.height * esc);
                cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                resolve(cv.toDataURL('image/jpeg', 0.8));
            };
            img.onerror = () => reject(new Error('Falha ao ler imagem.'));
            img.src = r.result;
        };
        r.readAsDataURL(arq);
    });
}

function renderizarVendas() {
    const f = $('#formVenda');
    if (!f.elements.data_emissao.value) f.elements.data_emissao.value = new Date().toISOString().slice(0, 10);
    const pubs = db.produtos.filter((p) => p.status === 'publicado').sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    f.elements.produto_id.innerHTML = pubs.length
        ? pubs.map((p) => `<option value="${p.id}">${escapar(p.nome)} (${escapar(p.sku)}) — ${p.estoque} un.</option>`).join('')
        : '<option value="">Cadastre um produto publicado</option>';

    preencherTabela('#tbVendas', [...db.pedidos].sort((a, b) => b.id - a.id), 5, (p) => `<tr>
        <td data-rotulo="Nº Pedido"><strong>#${escapar(p.numero)}</strong></td>
        <td data-rotulo="Destinatário">${escapar(p.destinatario)}</td>
        <td data-rotulo="Data">${dataBR(p.data_emissao)}</td>
        <td data-rotulo="Transportadora">${escapar(p.transportadora)}</td>
        <td data-rotulo="Status"><span class="status status-${p.status}">${STATUS_PEDIDO[p.status]}</span></td>
    </tr>`);
}

function renderizarSeparacao() {
    $('#abasSeparacao').innerHTML = [['em_separacao', 'Em separação'], ['separado', 'Separado'], ['pronto_envio', 'Pronto para envio']]
        .map(([k, txt]) => `<button type="button" data-acao="aba-sep" data-aba="${k}" class="${abaSeparacao === k ? 'ativo' : ''}">${txt} (${db.pedidos.filter((p) => p.status === k).length})</button>`).join('');

    const q = $('#buscaSeparacao').value.trim().toLowerCase();
    const pedidos = db.pedidos.filter((p) => p.status === abaSeparacao && (!q || p.numero.toLowerCase().includes(q) || p.destinatario.toLowerCase().includes(q)));
    if (!pedidos.length) { $('#listaSeparacao').innerHTML = '<p class="painel vazio">Nenhum pedido nesta etapa.</p>'; return; }

    $('#listaSeparacao').innerHTML = pedidos.map((ped) => {
        const emSep = ped.status === 'em_separacao';
        const linhas = db.pedido_itens.filter((i) => i.pedido_id === ped.id).map((it) => {
            const prod = db.produtos.find((p) => p.id === it.produto_id) || {}, cat = db.categorias.find((c) => c.id === prod.categoria_id);
            return `<tr><td data-rotulo="SKU">${escapar(prod.sku || '—')}</td><td data-rotulo="Produto">${escapar(prod.nome || '—')}</td><td data-rotulo="Categoria">${escapar(cat?.nome || '—')}</td><td data-rotulo="Qtd.">${it.quantidade} un.</td><td data-rotulo="Localização"><strong>${escapar(prod.localizacao || '—')}</strong></td><td data-rotulo="Ação"><button type="button" class="btn btn-vermelho btn-pequeno" data-acao="rem-item" data-id="${it.id}" ${emSep ? '' : 'disabled'}>Remover</button></td></tr>`;
        }).join('');

        return `<details class="card-pedido" open>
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
                    <section><dt>Nota</dt><dd>#${escapar(ped.numero)}</dd></section>
                    <section><dt>Emissão</dt><dd>${dataBR(ped.data_emissao)}</dd></section>
                    <section><dt>Volumes</dt><dd>${ped.volumes || 'Não informado'}</dd></section>
                </dl>
                <table class="tabela"><thead><tr><th>SKU</th><th>Produto</th><th>Categoria</th><th>Qtd.</th><th>Localização</th><th>Ação</th></tr></thead><tbody>${linhas}</tbody></table>
                <footer class="acoes-pedido">
                    <button type="button" class="btn btn-verde" data-acao="separar" data-id="${ped.id}" ${emSep ? '' : 'disabled'}>📦 Separar pedido</button>
                    <form class="form-volumes" data-form-vol="${ped.id}"><input type="number" name="volumes" min="1" placeholder="Volumes" value="${ped.volumes || ''}" required><button type="submit" class="btn btn-azul btn-pequeno">Salvar volumes</button></form>
                </footer>
            </section>
        </details>`;
    }).join('');
}

function separarPedido(id) {
    const ped = db.pedidos.find((p) => p.id === id);
    if (!ped || ped.status !== 'em_separacao') return;
    const itens = db.pedido_itens.filter((i) => i.pedido_id === ped.id);
    const falta = itens.find((it) => { const p = db.produtos.find((x) => x.id === it.produto_id); return !p || Number(p.estoque) < Number(it.quantidade); });
    if (falta) return notificar(`Estoque insuficiente para "${db.produtos.find((x) => x.id === falta.produto_id)?.nome || 'item'}".`, 'erro');

    itens.forEach((it) => {
        const p = db.produtos.find((x) => x.id === it.produto_id);
        p.estoque -= Number(it.quantidade);
        registrarMov(p.id, 'saida', Number(it.quantidade));
    });
    ped.status = ped.volumes ? 'pronto_envio' : 'separado';
    abaSeparacao = ped.status;
    salvarBanco(); renderizarSeparacao(); notificar(`Pedido #${ped.numero} separado.`);
}

function renderizarExpedicao() {
    const ord = { pronto_envio: 1, separado: 2, enviado: 3 };
    const lista = db.pedidos.filter((p) => ord[p.status]).sort((a, b) => ord[a.status] - ord[b.status]);
    preencherTabela('#tbExpedicao', lista, 6, (p) => {
        const acao = p.status === 'pronto_envio' ? `<button type="button" class="btn btn-verde btn-pequeno" data-acao="enviar" data-id="${p.id}">Marcar como enviado</button>`
            : p.status === 'separado' ? '<button type="button" class="btn btn-cinza btn-pequeno" data-acao="ir-vol">Informar volumes</button>' : '<span class="txt-verde">✔ Enviado</span>';
        return `<tr>
            <td data-rotulo="Nº Pedido"><strong>#${escapar(p.numero)}</strong></td>
            <td data-rotulo="Destinatário">${escapar(p.destinatario)}</td>
            <td data-rotulo="Transportadora">${escapar(p.transportadora)}</td>
            <td data-rotulo="Volumes">${p.volumes || '—'}</td>
            <td data-rotulo="Status"><span class="status status-${p.status}">${STATUS_PEDIDO[p.status]}</span></td>
            <td data-rotulo="Ação">${acao}</td>
        </tr>`;
    });
}

function renderizarConfig() {
    $('#perfilNome').value = sessao.nome;
    $('#chkTema').checked = document.documentElement.dataset.theme !== 'claro';
    const admin = pode('admin');
    $('#blocoAdmin').hidden = !admin;
    if (!admin) return;

    preencherTabela('#tbUsuarios', [...db.usuarios].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')), 5, (u) => `<tr>
        <td data-rotulo="Nome"><strong>${escapar(u.nome)}</strong></td>
        <td data-rotulo="E-mail">${escapar(u.email)}</td>
        <td data-rotulo="Telefone">${escapar(u.telefone || '—')}</td>
        <td data-rotulo="Cargo"><span class="selo selo-azul">${escapar(u.cargo)}</span></td>
        <td data-rotulo="Ações">
            <button type="button" class="btn btn-contorno btn-pequeno" data-acao="edit-usu" data-id="${u.id}">Editar</button>
            <button type="button" class="btn btn-vermelho btn-pequeno" data-acao="del-usu" data-id="${u.id}" ${u.id === sessao.id ? 'disabled' : ''}>Excluir</button>
        </td>
    </tr>`);

    const cats = [...db.categorias].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    $('#listaCategorias').innerHTML = cats.length
        ? cats.map((c) => `<li>${escapar(c.nome)} <small class="txt-suave">(${db.produtos.filter((p) => p.categoria_id === c.id).length})</small><button type="button" data-acao="del-cat" data-id="${c.id}">×</button></li>`).join('')
        : '<li class="txt-suave">Nenhuma categoria.</li>';

    preencherTabela('#tbHistorico', [...db.historico_login].sort((a, b) => new Date(b.logou_em) - new Date(a.logou_em)).slice(0, 30), 3, (h) => {
        const u = db.usuarios.find((x) => x.id === h.usuario_id);
        return `<tr><td data-rotulo="Nome">${escapar(u?.nome || '—')}</td><td data-rotulo="Cargo">${escapar(u?.cargo || '—')}</td><td data-rotulo="Data / Hora">${dataBR(h.logou_em, true)}</td></tr>`;
    });
}

function abrirModalUsuario(id = 0) {
    const f = $('#formUsuario'), u = db.usuarios.find((x) => x.id === Number(id));
    f.reset(); mostrarErro('#errosUsuario');
    f.elements.cargo.innerHTML = Object.keys(PERMISSOES).map((c) => `<option value="${c}">${c}</option>`).join('');
    $('#tituloModalUsuario').textContent = u ? 'Editar Usuário' : 'Adicionar Usuário';
    $('#dicaSenhaUsuario').hidden = !u;
    f.elements.senha.required = f.elements.confirmar.required = !u;
    f.elements.id.value = u?.id || '';
    if (u) ['nome', 'email', 'telefone', 'cargo'].forEach((k) => { f.elements[k].value = u[k] || ''; });
    else f.elements.cargo.value = 'Vendedor';
    $('#modalUsuario').showModal();
}

/* 5. AÇÕES E EVENTOS */
const ACOES = {
    demo:       (el) => { $('#loginEmail').value = el.dataset.email; $('#loginSenha').value = '123456'; },
    senha:      (el) => { const c = $(`#${el.dataset.alvo}`); if (c) c.type = c.type === 'password' ? 'text' : 'password'; },
    fechar:     (el) => el.closest('dialog')?.close(),
    ir:         (el) => navegarPara(el.dataset.secao),
    sair:       () => { localStorage.removeItem(CHAVE_SESSAO); sessao = null; atualizarAutenticacao(); },
    'aba-prod': (el) => { abaProduto = el.dataset.aba; renderizarProdutos(); },
    'aba-sep':  (el) => { abaSeparacao = el.dataset.aba; renderizarSeparacao(); },
    'edit-prod':(el) => abrirModalProduto(el.dataset.id),
    separar:    (el) => separarPedido(Number(el.dataset.id)),
    'ir-vol':   () => { if (pode('separacao')) { abaSeparacao = 'separado'; navegarPara('separacao'); } },
    'edit-usu': (el) => abrirModalUsuario(el.dataset.id),
    'rem-item': (el) => confirmar('Remover este item da separação?', () => {
        const id = Number(el.dataset.id), it = db.pedido_itens.find((i) => i.id === id);
        if (!it) return;
        db.pedido_itens = db.pedido_itens.filter((i) => i.id !== id);
        if (!db.pedido_itens.some((i) => i.pedido_id === it.pedido_id)) db.pedidos = db.pedidos.filter((p) => p.id !== it.pedido_id);
        salvarBanco(); renderizarSeparacao(); notificar('Item removido.');
    }),
    enviar:     (el) => {
        const ped = db.pedidos.find((p) => p.id === Number(el.dataset.id));
        if (ped) confirmar(`Confirmar envio do pedido #${ped.numero}?`, () => { ped.status = 'enviado'; salvarBanco(); renderizarExpedicao(); notificar(`Pedido #${ped.numero} enviado!`); });
    },
    'del-usu':  (el) => {
        const id = Number(el.dataset.id), u = db.usuarios.find((x) => x.id === id);
        if (u && id !== sessao.id) confirmar(`Excluir o usuário "${u.nome}"?`, () => { db.usuarios = db.usuarios.filter((x) => x.id !== id); salvarBanco(); renderizarConfig(); notificar('Usuário excluído.'); });
    },
    'del-cat':  (el) => {
        const id = Number(el.dataset.id), c = db.categorias.find((x) => x.id === id);
        if (c) confirmar(`Remover a categoria "${c.nome}"?`, () => {
            db.categorias = db.categorias.filter((x) => x.id !== id);
            db.produtos.forEach((p) => { if (p.categoria_id === id) p.categoria_id = null; });
            salvarBanco(); renderizarConfig(); notificar('Categoria removida.');
        });
    }
};

document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-acao]');
    if (el) ACOES[el.dataset.acao]?.(el);
});

$$('dialog.modal').forEach((d) => d.addEventListener('click', (ev) => { if (ev.target === d) d.close(); }));
$('#btnConfirmarSim').addEventListener('click', () => { $('#modalConfirmar').close(); acaoConfirmada?.(); acaoConfirmada = null; });
$('#btnMenuMobile').addEventListener('click', () => $('#sidebar').classList.toggle('aberta'));
$('#btnTemaTopo').addEventListener('click', () => aplicarTema(document.documentElement.dataset.theme === 'claro' ? 'escuro' : 'claro'));
$('#chkTema').addEventListener('change', (ev) => aplicarTema(ev.target.checked ? 'escuro' : 'claro'));

const FORMULARIOS = {
    formLogin: (f) => {
        const email = $('#loginEmail').value.trim().toLowerCase(), u = db.usuarios.find((x) => x.email.toLowerCase() === email && x.senha === $('#loginSenha').value);
        if (mostrarErro('#erroLogin', u ? '' : 'E-mail ou senha incorretos.')) return;
        if ($('#loginLembrar').checked) localStorage.setItem('lembrar_email', u.email); else localStorage.removeItem('lembrar_email');
        db.historico_login.push({ id: proximoId('historico'), usuario_id: u.id, logou_em: new Date().toISOString() });
        salvarBanco(); salvarSessao(u); atualizarAutenticacao();
    },
    formPesquisaInicio: (f) => {
        const q = f.elements.q.value.trim();
        if (pode('cadastros')) { abaProduto = 'publicado'; $('#buscaProduto').value = q; navegarPara('cadastros'); }
        else if (pode('separacao')) { $('#buscaSeparacao').value = q; navegarPara('separacao'); }
        f.reset();
    },
    formProduto: (f, ev) => {
        const id = Number(f.elements.id.value || 0), nome = f.elements.nome.value.trim(), sku = f.elements.sku.value.trim();
        const preco = Number(String(f.elements.preco.value).replace(',', '.')), estoque = Number(f.elements.estoque.value || 0);
        const promoStr = String(f.elements.promo_preco.value).trim().replace(',', '.'), promo = promoStr === '' ? null : Number(promoStr);
        const status = ev.submitter?.dataset.status || 'publicado';
        if (mostrarErro('#errosProduto', (!nome || !sku || Number.isNaN(preco) || preco < 0) ? 'Preencha nome, SKU e preço válido.'
            : db.produtos.some((p) => p.sku.toLowerCase() === sku.toLowerCase() && p.id !== id) ? 'Já existe outro produto com este SKU.' : '')) return;

        const atual = db.produtos.find((p) => p.id === id), ant = atual ? Number(atual.estoque) : 0;
        const reg = {
            id: id || proximoId('produtos'), nome, sku, preco, estoque, estoque_minimo: Number(f.elements.estoque_minimo.value || 0),
            categoria_id: f.elements.categoria_id.value ? Number(f.elements.categoria_id.value) : null, localizacao: f.elements.localizacao.value.trim(),
            cod_barras: f.elements.cod_barras.value.trim(), fornecedor: f.elements.fornecedor.value.trim(), plataforma: f.elements.plataforma.value.trim(),
            promo_dia: f.elements.promo_dia.value || '', promo_preco: Number.isNaN(promo) ? null : promo,
            breve_descricao: f.elements.breve_descricao.value.trim(), descricao: f.elements.descricao.value.trim(), imagem: imgTemp, status
        };
        if (atual) Object.assign(atual, reg); else db.produtos.push(reg);
        if (estoque !== ant) registrarMov(reg.id, estoque > ant ? 'entrada' : 'saida', Math.abs(estoque - ant));
        salvarBanco(); $('#modalProduto').close(); abaProduto = status; renderizarProdutos();
        notificar(status === 'rascunho' ? 'Rascunho salvo.' : 'Produto salvo.');
    },
    formVenda: (f) => {
        const numero = f.elements.numero.value.trim(), produto_id = Number(f.elements.produto_id.value);
        if (mostrarErro('#errosVenda', !produto_id ? 'Selecione um produto.' : db.pedidos.some((p) => p.numero === numero) ? 'Número de pedido já existente.' : '')) return;
        const pedido_id = proximoId('pedidos');
        db.pedidos.push({ id: pedido_id, numero, destinatario: f.elements.destinatario.value.trim(), transportadora: f.elements.transportadora.value.trim(), data_emissao: f.elements.data_emissao.value, volumes: null, status: 'em_separacao', criado_em: new Date().toISOString() });
        db.pedido_itens.push({ id: proximoId('pedido_itens'), pedido_id, produto_id, quantidade: Number(f.elements.quantidade.value) });
        salvarBanco(); f.reset(); f.elements.transportadora.value = 'Correio'; f.elements.quantidade.value = 1;
        renderizarVendas(); notificar(`Pedido #${numero} enviado para separação.`);
    },
    formNome: () => {
        const novo = $('#perfilNome').value.trim(), u = db.usuarios.find((x) => x.id === sessao.id);
        if (novo && u) { u.nome = novo; salvarBanco(); salvarSessao(u); notificar('Nome alterado.'); }
    },
    formSenha: (f) => {
        const u = db.usuarios.find((x) => x.id === sessao.id);
        if (!u || u.senha !== f.elements.atual.value) return notificar('Senha atual incorreta.', 'erro');
        if (f.elements.nova.value !== f.elements.confirmar.value) return notificar('Confirmação não confere.', 'erro');
        u.senha = f.elements.nova.value; salvarBanco(); f.reset(); notificar('Senha alterada.');
    },
    formUsuario: (f) => {
        const id = Number(f.elements.id.value || 0), email = f.elements.email.value.trim(), senha = f.elements.senha.value;
        if (mostrarErro('#errosUsuario', db.usuarios.some((u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== id) ? 'E-mail já cadastrado.'
            : ((!id || senha) && (senha.length < 6 || senha !== f.elements.confirmar.value)) ? 'Senha inválida ou confirmação diferente.' : '')) return;
        const dados = { nome: f.elements.nome.value.trim(), email, telefone: f.elements.telefone.value.trim(), cargo: f.elements.cargo.value, ...(senha ? { senha } : {}) };
        const u = db.usuarios.find((x) => x.id === id);
        if (u) { Object.assign(u, dados); if (u.id === sessao.id) { salvarSessao(u); montarMenu(); } }
        else db.usuarios.push({ id: proximoId('usuarios'), ...dados });
        salvarBanco(); $('#modalUsuario').close(); renderizarConfig(); notificar('Usuário salvo.');
    },
    formCategoria: (f) => {
        const nome = f.elements.nome.value.trim();
        if (!nome || db.categorias.some((c) => c.nome.toLowerCase() === nome.toLowerCase())) return notificar('Categoria já existente.', 'erro');
        db.categorias.push({ id: proximoId('categorias'), nome });
        salvarBanco(); f.reset(); renderizarConfig(); notificar('Categoria adicionada.');
    }
};

document.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const f = ev.target;
    if (FORMULARIOS[f.id]) return FORMULARIOS[f.id](f, ev);
    if (f.dataset.formVol) {
        const ped = db.pedidos.find((p) => p.id === Number(f.dataset.formVol)), vol = Number(f.elements.volumes.value);
        if (!ped || vol < 1) return;
        ped.volumes = vol;
        if (ped.status === 'separado') abaSeparacao = ped.status = 'pronto_envio';
        salvarBanco(); renderizarSeparacao(); notificar(`Volumes do pedido #${ped.numero} salvos.`);
    }
});

const irBaixo = () => { if (pode('cadastros')) { abaProduto = 'baixo'; navegarPara('cadastros'); } };
$('#cardBaixoEstoque').addEventListener('click', irBaixo);
$('#cardBaixoEstoque').addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); irBaixo(); } });
$('#buscaProduto').addEventListener('input', renderizarProdutos);
$('#buscaSeparacao').addEventListener('input', renderizarSeparacao);
$('#btnNovoProduto').addEventListener('click', () => abrirModalProduto(0));
$('#btnNovoUsuario').addEventListener('click', () => abrirModalUsuario(0));
$('#campoImagem').addEventListener('change', async (ev) => {
    if (!ev.target.files[0]) return;
    try { imgTemp = await redimensionarImagem(ev.target.files[0]); $('#previewImagem').src = imgTemp; $('#boxPreview').hidden = false; }
    catch (err) { notificar(err.message, 'erro'); }
});
$('#btnRemoverImg').addEventListener('click', () => { imgTemp = ''; $('#campoImagem').value = ''; $('#boxPreview').hidden = true; });
$('#btnExcluirProduto').addEventListener('click', () => {
    const id = Number($('#formProduto').elements.id.value);
    if (id) confirmar('Excluir este produto permanentemente?', () => {
        db.produtos = db.produtos.filter((p) => p.id !== id);
        db.movimentacoes = db.movimentacoes.filter((m) => m.produto_id !== id);
        db.pedido_itens = db.pedido_itens.filter((i) => i.produto_id !== id);
        salvarBanco(); $('#modalProduto').close(); renderizarProdutos(); notificar('Produto excluído.');
    });
});
$('#btnResetarBanco').addEventListener('click', () => confirmar('Restaurar dados originais de demonstração?', () => {
    db = dadosIniciais(); salvarBanco();
    salvarSessao(db.usuarios.find((u) => u.id === sessao.id) || db.usuarios[2]);
    renderizarConfig(); notificar('Dados restaurados.');
}));

aplicarTema(localStorage.getItem(CHAVE_TEMA) || 'escuro');
atualizarAutenticacao();
