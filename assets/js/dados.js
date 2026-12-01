/* ==============================================================
   StockControl - Camada de Dados e Sessão (JavaScript Puro)
   Simula o banco de dados usando localStorage no navegador,
   com os mesmos dados de exemplo do protótipo original.
   ============================================================== */

const CHAVE_BANCO = 'stockcontrol_db_v2';
const CHAVE_SESSAO = 'stockcontrol_usuario';
const CHAVE_FLASH = 'stockcontrol_flash';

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

function dadosIniciais() {
    const agora = Date.now();
    const hora = 3600 * 1000;
    const hojeData = new Date().toISOString().slice(0, 10);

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
            { id: 1, usuario_id: 1, logou_em: `${hojeData}T14:23:00` },
            { id: 2, usuario_id: 2, logou_em: `${hojeData}T12:45:00` },
            { id: 3, usuario_id: 3, logou_em: `${hojeData}T10:20:00` },
            { id: 4, usuario_id: 4, logou_em: `${hojeData}T09:06:00` },
            { id: 5, usuario_id: 5, logou_em: `${hojeData}T08:06:00` }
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
            {
                id: 1,
                nome: 'Tampa Móvel de Vidro da Lavadora Brastemp',
                sku: 'W11225557',
                preco: 287.99,
                estoque: 36,
                estoque_minimo: 5,
                promo_dia: '',
                promo_preco: null,
                cod_barras: '7891129255571',
                fornecedor: 'Whirlpool S.A.',
                plataforma: 'Mercado Livre',
                breve_descricao: 'Esta tampa é do tipo móvel superior, com acabamento seguro, indicada para a reposição e manutenção de lavadoras residenciais',
                descricao: 'Marca: Brastemp / Whirlpool\nCódigo: W11225557 (Substituído por W11393157)\nTipo: Tampa móvel superior\nMaterial: Vidro temperado e acabamento plástico\nCapacidade: 12kg / 13kg / 14kg\nCor: Borda cinza-escuro e vidro transparente\nConexão: Dispositivo de segurança mecânico para interrupção de ciclo\nModelos compatíveis: BWK12A, BWK12ABANA, BWK12ABBNA, BWK13A, BWK13AB, BWK14A, BWK14ABANA, BWK14ABBNA',
                localizacao: 'Matriz - A 21 Caixa 5 / Filial C22',
                imagem: '',
                categoria_id: 6,
                status: 'publicado'
            },
            {
                id: 2,
                nome: 'Filtro Secadora Brastemp',
                sku: '326043145',
                preco: 64.90,
                estoque: 12,
                estoque_minimo: 5,
                promo_dia: '',
                promo_preco: null,
                cod_barras: '7891129000011',
                fornecedor: 'Whirlpool S.A.',
                plataforma: 'Mercado Livre',
                breve_descricao: 'Filtro de fiapos para secadoras Brastemp.',
                descricao: '',
                localizacao: 'Matriz - B 03 Caixa 2',
                imagem: '',
                categoria_id: 3,
                status: 'publicado'
            },
            {
                id: 3,
                nome: 'Válvula Lavadora Brastemp',
                sku: 'W11245250',
                preco: 49.99,
                estoque: 3,
                estoque_minimo: 5,
                promo_dia: '',
                promo_preco: null,
                cod_barras: '7891129000028',
                fornecedor: 'Whirlpool S.A.',
                plataforma: 'Shopee',
                breve_descricao: 'Válvula de entrada de água para lavadoras.',
                descricao: '',
                localizacao: 'Matriz - B 07 Caixa 1',
                imagem: '',
                categoria_id: 6,
                status: 'publicado'
            },
            {
                id: 4,
                nome: 'Tampa Brastemp Bwg11',
                sku: 'W10512610',
                preco: 239.90,
                estoque: 8,
                estoque_minimo: 5,
                promo_dia: '',
                promo_preco: null,
                cod_barras: '7891129000035',
                fornecedor: 'Whirlpool S.A.',
                plataforma: 'Mercado Livre',
                breve_descricao: 'Tampa para lavadora Brastemp modelo BWG11.',
                descricao: '',
                localizacao: 'Filial - C 22',
                imagem: '',
                categoria_id: 6,
                status: 'publicado'
            },
            {
                id: 5,
                nome: 'Teclado Mecânico RGB',
                sku: 'TEC-RGB-01',
                preco: 349.90,
                estoque: 50,
                estoque_minimo: 10,
                promo_dia: '',
                promo_preco: null,
                cod_barras: '7890000000011',
                fornecedor: 'TechParts Ltda',
                plataforma: 'Loja própria',
                breve_descricao: 'Teclado mecânico com iluminação RGB.',
                descricao: '',
                localizacao: 'Matriz - D 01',
                imagem: '',
                categoria_id: 2,
                status: 'publicado'
            },
            {
                id: 6,
                nome: 'Mouse Gamer Pro',
                sku: 'MOU-PRO-01',
                preco: 159.90,
                estoque: 4,
                estoque_minimo: 10,
                promo_dia: '',
                promo_preco: null,
                cod_barras: '7890000000028',
                fornecedor: 'TechParts Ltda',
                plataforma: 'Loja própria',
                breve_descricao: 'Mouse gamer 16000 DPI.',
                descricao: '',
                localizacao: 'Matriz - D 02',
                imagem: '',
                categoria_id: 2,
                status: 'publicado'
            },
            {
                id: 7,
                nome: 'Headset Bluetooth',
                sku: 'HEA-BT-01',
                preco: 219.90,
                estoque: 2,
                estoque_minimo: 5,
                promo_dia: '',
                promo_preco: null,
                cod_barras: '7890000000035',
                fornecedor: 'TechParts Ltda',
                plataforma: 'Amazon',
                breve_descricao: 'Headset sem fio com microfone.',
                descricao: '',
                localizacao: 'Matriz - D 03',
                imagem: '',
                categoria_id: 1,
                status: 'rascunho'
            }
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

function lerBanco() {
    try {
        const salvo = localStorage.getItem(CHAVE_BANCO);
        if (salvo) return JSON.parse(salvo);
    } catch (e) { /* ignora */ }
    const inicial = dadosIniciais();
    salvarBanco(inicial);
    return inicial;
}

function salvarBanco(db) {
    try {
        localStorage.setItem(CHAVE_BANCO, JSON.stringify(db));
    } catch (e) {
        alert('Memória do navegador cheia.');
    }
}

function resetarBanco() {
    const inicial = dadosIniciais();
    salvarBanco(inicial);
    return inicial;
}

function proximoId(db, tabela) {
    db.seq[tabela] = (db.seq[tabela] || 0) + 1;
    return db.seq[tabela];
}

/* ---------------- Sessão e Permissões ---------------- */
function usuarioLogado() {
    try {
        const u = localStorage.getItem(CHAVE_SESSAO);
        return u ? JSON.parse(u) : null;
    } catch (e) {
        return null;
    }
}

function salvarSessao(usuario) {
    const resumo = { id: usuario.id, nome: usuario.nome, email: usuario.email, cargo: usuario.cargo };
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify(resumo));
}

function fazerLogout() {
    localStorage.removeItem(CHAVE_SESSAO);
    window.location.href = 'login.html';
}

function pode(area) {
    const u = usuarioLogado();
    if (!u) return false;
    return (PERMISSOES[u.cargo] || []).includes(area);
}

function exigirLogin() {
    const u = usuarioLogado();
    if (!u) {
        window.location.replace('login.html');
        return null;
    }
    return u;
}

function exigirPermissao(area) {
    const u = exigirLogin();
    if (!u) return null;
    if (!pode(area)) {
        definirFlash('Você não tem permissão para acessar esta área.', 'erro');
        window.location.replace('index.html');
        return null;
    }
    return u;
}

function registrarMovimentacao(db, produtoId, tipo, quantidade) {
    const u = usuarioLogado();
    db.movimentacoes.push({
        id: proximoId(db, 'movimentacoes'),
        produto_id: produtoId,
        tipo: tipo,
        quantidade: quantidade,
        usuario_id: u ? u.id : null,
        criado_em: new Date().toISOString()
    });
}

/* ---------------- Avisos (Flash / Toast) ---------------- */
function definirFlash(msg, tipo = 'sucesso') {
    try {
        sessionStorage.setItem(CHAVE_FLASH, JSON.stringify({ msg, tipo }));
    } catch (e) { /* ignora */ }
}

function consumirFlash() {
    try {
        const salvo = sessionStorage.getItem(CHAVE_FLASH);
        if (!salvo) return null;
        sessionStorage.removeItem(CHAVE_FLASH);
        return JSON.parse(salvo);
    } catch (e) {
        return null;
    }
}

/* ---------------- Utilitários de Formatação ---------------- */
function escapar(texto) {
    const div = document.createElement('div');
    div.textContent = texto == null ? '' : String(texto);
    return div.innerHTML;
}

function dinheiro(valor) {
    return 'R$ ' + Number(valor || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function dataBR(dataStr, comHora = false) {
    if (!dataStr) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(dataStr)) {
        const [a, m, d] = dataStr.split('-');
        return `${d}/${m}/${a}`;
    }
    const dt = new Date(dataStr);
    if (isNaN(dt.getTime())) return dataStr;
    if (comHora) {
        return dt.toLocaleDateString('pt-BR') + ' ' + dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }
    return dt.toLocaleDateString('pt-BR');
}

function paramUrl(chave) {
    return new URLSearchParams(window.location.search).get(chave);
}
