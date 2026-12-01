/* ==============================================================
   StockControl - JavaScript do site (JS puro, sem bibliotecas)
   Fiel ao funcionamento e ao visual do modelo original.
   ============================================================== */

/* ---------------- 1. Cabeçalho, Menu Lateral e Submenu ---------------- */
function montarLayout() {
    const layout = document.querySelector('.layout');
    if (!layout) return;

    const u = usuarioLogado();
    if (!u) return;

    const menuAtivo = layout.dataset.menu || '';
    const itensMenu = [
        ['vendas',    'Vendas',    'vendas.html',    'vendas'],
        ['cadastros', 'Cadastros', 'produtos.html',  'cadastros'],
        ['separacao', 'Separação', 'separacao.html', 'separacao'],
        ['expedicao', 'Expedição', 'expedicao.html', 'expedicao'],
        ['suporte',   'Suporte',   'suporte.html',   'suporte']
    ];

    const linksHtml = itensMenu
        .filter(([, , , perm]) => pode(perm))
        .map(([chave, texto, link]) => `<a href="${link}" class="${menuAtivo === chave ? 'ativo' : ''}">${texto}</a>`)
        .join('');

    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.innerHTML = `
            <a href="index.html" class="logo"><img src="assets/img/logo.png" alt="StockControl"></a>

            <nav class="menu">
                ${linksHtml}
                <hr>
                <a href="configuracoes.html" class="${menuAtivo === 'configuracoes' ? 'ativo' : ''}">Configurações</a>
                <a href="login.html" id="btnSair">Sair</a>
            </nav>

            <p class="grupo">Grupo: Vitor Pereira, Felipe Ecel, Gustavo G</p>
        `;
    }

    const topoContainer = document.getElementById('topoContainer');
    if (topoContainer) {
        topoContainer.innerHTML = `
            <header class="topo">
                <button class="btn-menu" id="btnMenu" aria-label="Abrir menu">&#9776;</button>
                <div class="perfil">
                    <div class="avatar" aria-hidden="true">&#128100;</div>
                    <span>${escapar(u.cargo)}</span>
                </div>
            </header>
        `;
    }

    // Submenu de Cadastros ("-Feitos  -Rascunhos  -Novo Produto ...")
    const sub = document.getElementById('submenuCadastros');
    if (sub) {
        const subAtivo = sub.dataset.sub || '';
        const linksSub = [
            ['feitos',     'Feitos',        'produtos.html'],
            ['rascunhos',  'Rascunhos',     'produtos.html?status=rascunho'],
            ['novo',       'Novo Produto',  'produto.html'],
            ['estoque',    'Estoque',       'produtos.html?filtro=baixo'],
            ['local',      'Local Produto', 'local.html'],
            ['categorias', 'Categorias',    'categorias.html'],
            ['ajuda',      'Pedir ajuda',   'suporte.html']
        ];
        sub.innerHTML = linksSub
            .filter(([chave]) => chave !== 'categorias' || pode('admin'))
            .map(([chave, texto, url]) => `<a href="${url}" class="${subAtivo === chave ? 'ativo' : ''}">-${texto}</a>`)
            .join('');
    }

    document.getElementById('btnSair')?.addEventListener('click', (ev) => {
        ev.preventDefault();
        fazerLogout();
    });

    const btnMenu = document.getElementById('btnMenu');
    if (btnMenu && sidebar) {
        btnMenu.addEventListener('click', () => sidebar.classList.toggle('aberta'));
    }
}

/* ---------------- 2. Toasts e Janela de Confirmação ---------------- */
function garantirContainersFlutuantes() {
    if (!document.getElementById('toastContainer')) {
        const tc = document.createElement('div');
        tc.id = 'toastContainer';
        document.body.appendChild(tc);
    }

    if (!document.getElementById('modalConfirmar')) {
        const modal = document.createElement('div');
        modal.className = 'modal-fundo';
        modal.id = 'modalConfirmar';
        modal.hidden = true;
        modal.innerHTML = `
            <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitulo">
                <button type="button" class="modal-x" data-fechar aria-label="Fechar">&times;</button>
                <h3 id="modalTitulo">Confirmação</h3>
                <p id="modalTexto"></p>
                <div class="modal-botoes">
                    <button type="button" class="btn btn-verde" id="modalSim">Confirmar</button>
                    <button type="button" class="btn btn-vermelho" data-fechar>Cancelar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
}

function mostrarToast(msg, tipo = 'sucesso') {
    garantirContainersFlutuantes();
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${tipo}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
        <span>${tipo === 'sucesso' ? '&#10004;' : '&#9888;'}</span>
        ${escapar(msg)}
        <button type="button" class="toast-fechar" aria-label="Fechar">&times;</button>
    `;
    toast.querySelector('.toast-fechar').addEventListener('click', () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}

let acaoConfirmadaAtual = null;

function abrirModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    const primeiro = modal.querySelector('input, button');
    if (primeiro) primeiro.focus();
}

function fecharModal(modal) {
    if (!modal) return;
    modal.hidden = true;
}

function confirmarAcao(pergunta, callback) {
    garantirContainersFlutuantes();
    const modal = document.getElementById('modalConfirmar');
    document.getElementById('modalTexto').textContent = pergunta;
    acaoConfirmadaAtual = callback;
    abrirModal(modal);
}

function ativarComportamentosGlobais() {
    garantirContainersFlutuantes();

    const flash = consumirFlash();
    if (flash) mostrarToast(flash.msg, flash.tipo);

    document.querySelectorAll('.ver-senha').forEach((botao) => {
        botao.addEventListener('click', () => {
            const campo = document.getElementById(botao.dataset.alvo);
            if (campo) campo.type = campo.type === 'password' ? 'text' : 'password';
        });
    });

    document.querySelectorAll('.modal-fundo').forEach((fundo) => {
        fundo.querySelectorAll('[data-fechar]').forEach((b) =>
            b.addEventListener('click', () => fecharModal(fundo))
        );
        fundo.addEventListener('click', (ev) => {
            if (ev.target === fundo) fecharModal(fundo);
        });
    });

    document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') {
            document.querySelectorAll('.modal-fundo:not([hidden])').forEach(fecharModal);
        }
    });

    document.getElementById('modalSim')?.addEventListener('click', () => {
        fecharModal(document.getElementById('modalConfirmar'));
        if (typeof acaoConfirmadaAtual === 'function') {
            const fn = acaoConfirmadaAtual;
            acaoConfirmadaAtual = null;
            fn();
        }
    });
}

/* ---------------- 3. Controladores de cada Tela ---------------- */

/* TELA: Login */
function iniciarLogin() {
    if (usuarioLogado()) {
        window.location.replace('index.html');
        return;
    }

    const db = lerBanco();
    const form = document.getElementById('formLogin');
    const campoEmail = document.getElementById('email');
    const campoSenha = document.getElementById('senha');
    const campoLembrar = document.getElementById('lembrar');
    const erroBox = document.getElementById('erroLogin');

    const emailSalvo = localStorage.getItem('lembrar_email') || '';
    if (emailSalvo) {
        campoEmail.value = emailSalvo;
        campoLembrar.checked = true;
    }

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const email = campoEmail.value.trim().toLowerCase();
        const senha = campoSenha.value;

        const u = db.usuarios.find((x) => x.email.toLowerCase() === email && x.senha === senha);
        if (!u) {
            erroBox.textContent = 'E-mail ou senha incorretos.';
            erroBox.hidden = false;
            return;
        }

        if (campoLembrar.checked) {
            localStorage.setItem('lembrar_email', u.email);
        } else {
            localStorage.removeItem('lembrar_email');
        }

        db.historico_login.push({
            id: proximoId(db, 'historico'),
            usuario_id: u.id,
            logou_em: new Date().toISOString()
        });
        salvarBanco(db);
        salvarSessao(u);
        window.location.href = 'index.html';
    });
}

/* TELA: Início */
function iniciarPainel() {
    const u = exigirLogin();
    if (!u) return;
    montarLayout();

    const db = lerBanco();
    document.getElementById('boasVindas').textContent = `Bem vindo, ${u.nome}!`;

    const formPesquisa = document.getElementById('formPesquisaInicio');
    formPesquisa.action = pode('cadastros') ? 'produtos.html' : 'separacao.html';

    const totalItens = db.produtos.reduce((soma, p) => soma + Number(p.estoque || 0), 0);
    const totalProdutos = db.produtos.length;
    const baixoEstoque = db.produtos.filter((p) => Number(p.estoque) <= Number(p.estoque_minimo)).length;

    document.getElementById('numTotalItens').textContent = totalItens.toLocaleString('pt-BR');
    document.getElementById('seloTotalProdutos').textContent = `${totalProdutos} produtos cadastrados`;
    document.getElementById('numBaixoEstoque').textContent = baixoEstoque;

    const cardBaixo = document.getElementById('cardBaixoEstoque');
    cardBaixo.href = pode('cadastros') ? 'produtos.html?filtro=baixo' : '#';

    const ultimas = [...db.movimentacoes]
        .sort((a, b) => new Date(b.criado_em) - new Date(a.criado_em))
        .slice(0, 5);

    const tbody = document.getElementById('listaMovimentacoes');
    if (!ultimas.length) {
        tbody.innerHTML = '<tr><td colspan="5">Nenhuma movimentação ainda.</td></tr>';
        return;
    }

    tbody.innerHTML = ultimas.map((m) => {
        const prod = db.produtos.find((p) => p.id === m.produto_id);
        const usu = db.usuarios.find((x) => x.id === m.usuario_id);
        const entrada = m.tipo === 'entrada';
        return `
            <tr>
                <td data-rotulo="Data/Hora">${dataBR(m.criado_em, true)}</td>
                <td data-rotulo="Tipo">
                    <span class="selo ${entrada ? 'selo-verde' : 'selo-azul'}">
                        ${entrada ? '&darr; Entrada' : '&uarr; Saída'}
                    </span>
                </td>
                <td data-rotulo="Produto">${escapar(prod ? prod.nome : '—')}</td>
                <td data-rotulo="Quantidade">
                    <span class="${entrada ? 'txt-verde' : 'txt-vermelho'}">${entrada ? '+' : '-'}${m.quantidade} un.</span>
                </td>
                <td data-rotulo="Usuário">${escapar(usu ? usu.nome : '—')}</td>
            </tr>
        `;
    }).join('');
}

/* TELA: Lista de Produtos */
function iniciarProdutos() {
    if (!exigirPermissao('cadastros')) return;

    const status = paramUrl('status') === 'rascunho' ? 'rascunho' : 'publicado';
    const baixo = paramUrl('filtro') === 'baixo';
    const qInicial = (paramUrl('q') || '').trim();

    const sub = document.getElementById('submenuCadastros');
    if (baixo) {
        sub.dataset.sub = 'estoque';
        document.getElementById('tituloProdutos').innerHTML = 'ESTOQUE BAIXO &#128722;';
    } else if (status === 'rascunho') {
        sub.dataset.sub = 'rascunhos';
        document.getElementById('tituloProdutos').innerHTML = 'RASCUNHOS &#128722;';
    } else {
        sub.dataset.sub = 'feitos';
        document.getElementById('tituloProdutos').innerHTML = 'PRODUTOS CADASTRADOS &#128722;';
    }

    montarLayout();

    const db = lerBanco();
    const campoBusca = document.getElementById('buscaProduto');
    campoBusca.value = qInicial;

    function renderizar() {
        const termo = campoBusca.value.trim().toLowerCase();
        const filtrados = db.produtos
            .filter((p) => (baixo ? Number(p.estoque) <= Number(p.estoque_minimo) : p.status === status))
            .filter((p) => {
                if (!termo) return true;
                return (
                    p.nome.toLowerCase().includes(termo) ||
                    p.sku.toLowerCase().includes(termo) ||
                    (p.cod_barras || '').toLowerCase().includes(termo)
                );
            })
            .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

        const container = document.getElementById('listaProdutos');
        if (!filtrados.length) {
            container.innerHTML = '<p class="vazio">Nenhum produto encontrado.</p>';
            return;
        }

        container.innerHTML = filtrados.map((p) => `
            <a class="linha-produto" href="produto.html?id=${p.id}">
                <div><span>Produto:</span><strong>${escapar(p.nome)}</strong></div>
                <div><span>SKU:</span><strong>${escapar(p.sku)}</strong></div>
                <div><span>Preço:</span><strong>${dinheiro(p.preco)}</strong></div>
                <div><span>Estoque:</span>
                    <strong class="${Number(p.estoque) <= Number(p.estoque_minimo) ? 'txt-vermelho' : ''}">${p.estoque} un.</strong>
                </div>
            </a>
        `).join('');
    }

    document.getElementById('formBuscaProdutos').addEventListener('submit', (e) => {
        e.preventDefault();
        renderizar();
    });
    campoBusca.addEventListener('input', renderizar);
    renderizar();
}

function lerImagemRedimensionada(arquivo) {
    return new Promise((resolve, reject) => {
        if (!arquivo.type.startsWith('image/')) {
            reject(new Error('Envie uma imagem JPG, PNG ou WEBP.'));
            return;
        }
        const leitor = new FileReader();
        leitor.onload = () => {
            const img = new Image();
            img.onload = () => {
                const max = 480;
                let { width, height } = img;
                if (width > max || height > max) {
                    const prop = Math.min(max / width, max / height);
                    width = Math.round(width * prop);
                    height = Math.round(height * prop);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                canvas.getContext('2d').drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', 0.82));
            };
            img.onerror = () => reject(new Error('Falha ao enviar a imagem.'));
            img.src = leitor.result;
        };
        leitor.onerror = () => reject(new Error('Falha ao enviar a imagem.'));
        leitor.readAsDataURL(arquivo);
    });
}

/* TELA: Cadastro de Produtos */
function iniciarProdutoForm() {
    if (!exigirPermissao('cadastros')) return;

    const id = Number(paramUrl('id') || 0);
    const sub = document.getElementById('submenuCadastros');
    sub.dataset.sub = id ? '' : 'novo';
    montarLayout();

    const db = lerBanco();
    const form = document.getElementById('formProduto');
    const selectCat = form.elements.categoria_id;
    const preview = document.getElementById('previewImagem');
    const inputImg = document.getElementById('campoImagem');
    const btnExcluir = document.getElementById('btnExcluirProduto');
    const errosBox = document.getElementById('errosProduto');

    const catsOrdenadas = [...db.categorias].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    selectCat.innerHTML = '<option value="">— nenhuma —</option>' +
        catsOrdenadas.map((c) => `<option value="${c.id}">${escapar(c.nome)}</option>`).join('');

    let prodAtual = null;
    let imagemBase64 = '';

    if (id) {
        prodAtual = db.produtos.find((x) => x.id === id);
        if (!prodAtual) {
            definirFlash('Produto não encontrado.', 'erro');
            window.location.replace('produtos.html');
            return;
        }
        document.title = `${prodAtual.nome} | StockControl`;
        form.elements.nome.value = prodAtual.nome;
        form.elements.sku.value = prodAtual.sku;
        form.elements.preco.value = prodAtual.preco;
        form.elements.estoque.value = prodAtual.estoque;
        form.elements.estoque_minimo.value = prodAtual.estoque_minimo;
        form.elements.promo_dia.value = prodAtual.promo_dia || '';
        form.elements.promo_preco.value = prodAtual.promo_preco ?? '';
        form.elements.cod_barras.value = prodAtual.cod_barras || '';
        form.elements.fornecedor.value = prodAtual.fornecedor || '';
        form.elements.plataforma.value = prodAtual.plataforma || '';
        form.elements.categoria_id.value = prodAtual.categoria_id || '';
        form.elements.localizacao.value = prodAtual.localizacao || '';
        form.elements.breve_descricao.value = prodAtual.breve_descricao || '';
        form.elements.descricao.value = prodAtual.descricao || '';

        if (prodAtual.imagem) {
            imagemBase64 = prodAtual.imagem;
            preview.src = imagemBase64;
            preview.hidden = false;
        }
        btnExcluir.hidden = false;
    }

    inputImg.addEventListener('change', async () => {
        const arq = inputImg.files[0];
        if (!arq) return;
        try {
            imagemBase64 = await lerImagemRedimensionada(arq);
            preview.src = imagemBase64;
            preview.hidden = false;
        } catch (err) {
            mostrarToast(err.message, 'erro');
        }
    });

    let salvarComoRascunho = false;
    document.getElementById('btnRascunho').addEventListener('click', () => { salvarComoRascunho = true; });
    document.getElementById('btnPublicar').addEventListener('click', () => { salvarComoRascunho = false; });

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        errosBox.innerHTML = '';

        const nome = form.elements.nome.value.trim();
        const sku = form.elements.sku.value.trim();
        const preco = Number(String(form.elements.preco.value).replace(',', '.'));
        const estoque = Number(form.elements.estoque.value || 0);
        const estoqueMin = Number(form.elements.estoque_minimo.value || 0);
        const promoPrecoStr = String(form.elements.promo_preco.value).trim().replace(',', '.');
        const promoPreco = promoPrecoStr === '' ? null : Number(promoPrecoStr);

        const erros = [];
        if (!nome) erros.push('Informe o nome do produto.');
        if (!sku) erros.push('Informe o SKU.');
        if (isNaN(preco) || preco < 0) erros.push('Preço inválido.');
        if (estoque < 0) erros.push('O estoque não pode ser negativo.');
        if (promoPreco !== null && isNaN(promoPreco)) erros.push('Preço da promoção inválido.');

        const duplicado = db.produtos.find((x) => x.sku.toLowerCase() === sku.toLowerCase() && x.id !== id);
        if (duplicado) erros.push('Já existe outro produto com este SKU.');

        if (erros.length) {
            errosBox.innerHTML = erros.map((e) => `<p class="alerta-erro">${escapar(e)}</p>`).join('');
            return;
        }

        const estoqueAntigo = prodAtual ? Number(prodAtual.estoque) : 0;
        const dados = {
            id: id || proximoId(db, 'produtos'),
            nome,
            sku,
            preco,
            estoque,
            estoque_minimo: estoqueMin,
            promo_dia: form.elements.promo_dia.value || '',
            promo_preco: promoPreco,
            cod_barras: form.elements.cod_barras.value.trim(),
            fornecedor: form.elements.fornecedor.value.trim(),
            plataforma: form.elements.plataforma.value.trim(),
            categoria_id: form.elements.categoria_id.value ? Number(form.elements.categoria_id.value) : null,
            localizacao: form.elements.localizacao.value.trim(),
            breve_descricao: form.elements.breve_descricao.value.trim(),
            descricao: form.elements.descricao.value.trim(),
            imagem: imagemBase64,
            status: salvarComoRascunho ? 'rascunho' : 'publicado'
        };

        if (prodAtual) {
            Object.assign(prodAtual, dados);
        } else {
            db.produtos.push(dados);
        }

        const diff = estoque - estoqueAntigo;
        if (diff !== 0) {
            registrarMovimentacao(db, dados.id, diff > 0 ? 'entrada' : 'saida', Math.abs(diff));
        }

        salvarBanco(db);
        definirFlash(dados.status === 'rascunho' ? 'Rascunho salvo.' : 'Produto salvo com sucesso.');
        window.location.href = `produto.html?id=${dados.id}`;
    });

    btnExcluir.addEventListener('click', () => {
        confirmarAcao(
            'Tem certeza de que deseja excluir o produto do estoque? Após clicar em "Confirmar" todo progresso será perdido.',
            () => {
                db.produtos = db.produtos.filter((x) => x.id !== id);
                db.movimentacoes = db.movimentacoes.filter((m) => m.produto_id !== id);
                db.pedido_itens = db.pedido_itens.filter((i) => i.produto_id !== id);
                salvarBanco(db);
                definirFlash('Produto excluído.');
                window.location.href = 'produtos.html';
            }
        );
    });
}

/* TELA: Local Produto */
function iniciarLocal() {
    if (!exigirPermissao('cadastros')) return;
    montarLayout();

    const db = lerBanco();
    const input = document.getElementById('campoLocalizar');
    const caixa = document.getElementById('resultadoLocal');
    const tbody = document.getElementById('tbodyLocal');

    function buscar() {
        const termo = input.value.trim().toLowerCase();
        if (!termo) {
            caixa.hidden = true;
            return;
        }
        caixa.hidden = false;
        const achados = db.produtos
            .filter((p) =>
                p.nome.toLowerCase().includes(termo) ||
                p.sku.toLowerCase().includes(termo) ||
                (p.cod_barras || '').toLowerCase().includes(termo)
            )
            .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
            .slice(0, 20);

        if (!achados.length) {
            tbody.innerHTML = `<tr><td colspan="4">Nenhum produto encontrado para "${escapar(input.value)}".</td></tr>`;
            return;
        }

        tbody.innerHTML = achados.map((r) => `
            <tr>
                <td data-rotulo="Produto">${escapar(r.nome)}</td>
                <td data-rotulo="SKU">${escapar(r.sku)}</td>
                <td data-rotulo="Cod. Barras">${escapar(r.cod_barras)}</td>
                <td data-rotulo="Local"><strong>${escapar(r.localizacao || 'Não informado')}</strong></td>
            </tr>
        `).join('');
    }

    document.getElementById('formLocal').addEventListener('submit', (e) => {
        e.preventDefault();
        buscar();
    });
    input.addEventListener('input', buscar);
}

/* TELA: Vendas */
function iniciarVendas() {
    if (!exigirPermissao('vendas')) return;
    montarLayout();

    const db = lerBanco();
    const form = document.getElementById('formVenda');
    const selectProd = form.elements.produto_id;
    const tbody = document.getElementById('tbodyVendas');
    const errosBox = document.getElementById('errosVenda');

    form.elements.data_emissao.value = new Date().toISOString().slice(0, 10);

    function carregarSelectETabela() {
        const publicados = db.produtos
            .filter((p) => p.status === 'publicado')
            .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

        selectProd.innerHTML = publicados.map((p) =>
            `<option value="${p.id}">${escapar(p.nome)} (${escapar(p.sku)}) — ${p.estoque} em estoque</option>`
        ).join('');

        const pedidos = [...db.pedidos].sort((a, b) => b.id - a.id);
        tbody.innerHTML = pedidos.map((p) => `
            <tr>
                <td data-rotulo="Nº Pedido">${escapar(p.numero)}</td>
                <td data-rotulo="Destinatário">${escapar(p.destinatario)}</td>
                <td data-rotulo="Data">${dataBR(p.data_emissao)}</td>
                <td data-rotulo="Transportadora">${escapar(p.transportadora)}</td>
                <td data-rotulo="Status"><span class="status status-${p.status}">${STATUS_PEDIDO[p.status]}</span></td>
            </tr>
        `).join('');
    }

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        errosBox.innerHTML = '';

        const numero = form.elements.numero.value.trim();
        const destinatario = form.elements.destinatario.value.trim();
        const transportadora = form.elements.transportadora.value.trim();
        const dataEmissao = form.elements.data_emissao.value;
        const produtoId = Number(form.elements.produto_id.value);
        const quantidade = Number(form.elements.quantidade.value);

        const erros = [];
        if (!numero || !destinatario || !transportadora) erros.push('Preencha todos os campos.');
        if (quantidade < 1) erros.push('A quantidade deve ser pelo menos 1.');
        if (db.pedidos.some((p) => p.numero === numero)) erros.push('Já existe um pedido com este número.');

        if (erros.length) {
            errosBox.innerHTML = erros.map((e) => `<p class="alerta-erro">${escapar(e)}</p>`).join('');
            return;
        }

        const pedidoId = proximoId(db, 'pedidos');
        db.pedidos.push({
            id: pedidoId,
            numero,
            destinatario,
            transportadora,
            data_emissao: dataEmissao,
            volumes: null,
            status: 'em_separacao',
            criado_em: new Date().toISOString()
        });
        db.pedido_itens.push({
            id: proximoId(db, 'pedido_itens'),
            pedido_id: pedidoId,
            produto_id: produtoId,
            quantidade
        });

        salvarBanco(db);
        form.reset();
        form.elements.transportadora.value = 'Correio';
        form.elements.data_emissao.value = new Date().toISOString().slice(0, 10);
        form.elements.quantidade.value = 1;
        mostrarToast(`Pedido ${numero} criado e enviado para separação.`);
        carregarSelectETabela();
    });

    carregarSelectETabela();
}

/* TELA: Separação */
function iniciarSeparacao() {
    if (!exigirPermissao('separacao')) return;
    montarLayout();

    const db = lerBanco();
    const abasInfo = [
        ['em_separacao', 'Em separação'],
        ['separado',     'Separado'],
        ['pronto_envio', 'Pronto para envio']
    ];
    let statusAtual = abasInfo.some(([k]) => k === paramUrl('status')) ? paramUrl('status') : 'em_separacao';

    const campoBusca = document.getElementById('buscaSeparacao');
    campoBusca.value = paramUrl('q') || '';

    function renderizar() {
        const abasEl = document.getElementById('abasSeparacao');
        abasEl.innerHTML = abasInfo.map(([chave, rotulo]) => {
            const total = db.pedidos.filter((p) => p.status === chave).length;
            return `<a data-aba="${chave}" class="${statusAtual === chave ? 'ativo' : ''}">${rotulo}<strong>${total}</strong></a>`;
        }).join('');

        abasEl.querySelectorAll('[data-aba]').forEach((link) => {
            link.addEventListener('click', () => {
                statusAtual = link.dataset.aba;
                renderizar();
            });
        });

        const termo = campoBusca.value.trim().toLowerCase();
        const pedidos = db.pedidos
            .filter((p) => p.status === statusAtual)
            .filter((p) => !termo || p.numero.toLowerCase().includes(termo) || p.destinatario.toLowerCase().includes(termo))
            .sort((a, b) => (a.data_emissao || '').localeCompare(b.data_emissao || ''));

        const lista = document.getElementById('listaPedidosSeparacao');
        if (!pedidos.length) {
            lista.innerHTML = '<p class="vazio">Nenhum pedido nesta etapa.</p>';
            return;
        }

        lista.innerHTML = pedidos.map((ped) => {
            const itens = db.pedido_itens.filter((i) => i.pedido_id === ped.id);
            const linhasItens = itens.map((it) => {
                const prod = db.produtos.find((p) => p.id === it.produto_id) || {};
                const cat = db.categorias.find((c) => c.id === prod.categoria_id);
                return `
                    <tr>
                        <td data-rotulo="Código">${escapar(prod.sku || '—')}</td>
                        <td data-rotulo="Produto">${escapar(prod.nome || '—')}</td>
                        <td data-rotulo="Categoria">${escapar(cat ? cat.nome : '—')}</td>
                        <td data-rotulo="Quantidade">${it.quantidade}</td>
                        <td data-rotulo="Localização">${escapar(prod.localizacao || '—')}</td>
                    </tr>
                `;
            }).join('');

            return `
                <details class="pedido">
                    <summary>
                        <span class="hamburguer" aria-hidden="true">&#9776;</span>
                        <span><small>Nº Pedido</small>${escapar(ped.numero)}</span>
                        <span><small>Data</small>${dataBR(ped.data_emissao)}</span>
                        <span><small>Transportadora</small>${escapar(ped.transportadora)}</span>
                    </summary>
                    <div class="pedido-corpo">
                        <h3>${escapar(ped.destinatario)}</h3>
                        <table class="tabela tabela-mini">
                            <thead><tr><th>Código</th><th>Produto</th><th>Categoria</th><th>Quantidade</th><th>Localização</th></tr></thead>
                            <tbody>${linhasItens}</tbody>
                        </table>
                        <a class="btn btn-azul" href="pedido.html?id=${ped.id}">Abrir dados da nota &rarr;</a>
                    </div>
                </details>
            `;
        }).join('');
    }

    document.getElementById('formBuscaSeparacao').addEventListener('submit', (e) => {
        e.preventDefault();
        renderizar();
    });
    campoBusca.addEventListener('input', renderizar);
    renderizar();
}

/* TELA: Dados da Nota */
function iniciarPedido() {
    if (!exigirPermissao('separacao')) return;
    montarLayout();

    const db = lerBanco();
    const id = Number(paramUrl('id') || 0);
    const pedido = db.pedidos.find((p) => p.id === id);

    if (!pedido) {
        definirFlash('Pedido não encontrado.', 'erro');
        window.location.replace('separacao.html');
        return;
    }

    const modalVolumes = document.getElementById('modalVolumes');
    const inputVolumes = document.getElementById('campoVolumes');

    function renderizar() {
        document.title = `Pedido ${pedido.numero} | StockControl`;
        document.getElementById('linkVoltarSeparacao').href = `separacao.html?status=${pedido.status}`;

        const badge = document.getElementById('statusNota');
        badge.className = `status status-${pedido.status}`;
        badge.textContent = STATUS_PEDIDO[pedido.status];

        document.getElementById('notaDestinatario').textContent = pedido.destinatario;
        document.getElementById('notaNumero').textContent = pedido.numero;
        document.getElementById('notaData').textContent = dataBR(pedido.data_emissao);
        document.getElementById('notaVolumes').textContent = pedido.volumes || '—';
        inputVolumes.value = pedido.volumes || '';

        const itens = db.pedido_itens.filter((i) => i.pedido_id === pedido.id);
        const tbody = document.getElementById('tbodyItensNota');

        tbody.innerHTML = itens.map((it) => {
            const prod = db.produtos.find((p) => p.id === it.produto_id) || {};
            const desabilitado = pedido.status !== 'em_separacao' ? 'disabled' : '';
            return `
                <tr>
                    <td>
                        <details class="menu-acoes">
                            <summary aria-label="Ações">&#9776;</summary>
                            <div class="menu-acoes-lista">
                                <button type="button" data-acao="separar" ${desabilitado}>&#128230; Separar pedido</button>
                                <button type="button" data-acao="volumes">&#128260; Atualizar volumes</button>
                                <button type="button" class="txt-azul" data-acao="remover" data-item="${it.id}" ${desabilitado}>
                                    &#128465; Remover da separação
                                </button>
                            </div>
                        </details>
                    </td>
                    <td data-rotulo="Produto">${escapar(prod.nome || '—')}</td>
                    <td data-rotulo="SKU">${escapar(prod.sku || '—')}</td>
                    <td data-rotulo="Quantidade">${it.quantidade} Un</td>
                    <td data-rotulo="Transportadora">${escapar(pedido.transportadora)}</td>
                </tr>
            `;
        }).join('');

        tbody.querySelectorAll('[data-acao="separar"]').forEach((b) =>
            b.addEventListener('click', () => {
                b.closest('details')?.removeAttribute('open');
                separarPedido();
            })
        );

        tbody.querySelectorAll('[data-acao="volumes"]').forEach((b) =>
            b.addEventListener('click', () => {
                b.closest('details')?.removeAttribute('open');
                abrirModal(modalVolumes);
            })
        );

        tbody.querySelectorAll('[data-acao="remover"]').forEach((b) =>
            b.addEventListener('click', () => {
                b.closest('details')?.removeAttribute('open');
                const itemId = Number(b.dataset.item);
                confirmarAcao('Você confirma a remoção do item selecionado da separação?', () => removerItem(itemId));
            })
        );
    }

    function separarPedido() {
        if (pedido.status !== 'em_separacao') {
            mostrarToast('Este pedido já foi separado.', 'erro');
            return;
        }
        const itens = db.pedido_itens.filter((i) => i.pedido_id === pedido.id);
        const faltando = itens.filter((it) => {
            const p = db.produtos.find((x) => x.id === it.produto_id);
            return !p || Number(p.estoque) < Number(it.quantidade);
        });

        if (faltando.length) {
            const nomes = faltando.map((it) => {
                const p = db.produtos.find((x) => x.id === it.produto_id);
                return p ? p.nome : '—';
            }).join(', ');
            mostrarToast(`Estoque insuficiente para: ${nomes}`, 'erro');
            return;
        }

        itens.forEach((it) => {
            const p = db.produtos.find((x) => x.id === it.produto_id);
            p.estoque -= Number(it.quantidade);
            registrarMovimentacao(db, p.id, 'saida', Number(it.quantidade));
        });

        pedido.status = pedido.volumes ? 'pronto_envio' : 'separado';
        salvarBanco(db);
        mostrarToast('Pedido separado com sucesso.');
        renderizar();
    }

    function removerItem(itemId) {
        db.pedido_itens = db.pedido_itens.filter((i) => i.id !== itemId);
        const restantes = db.pedido_itens.filter((i) => i.pedido_id === pedido.id);
        if (!restantes.length) {
            db.pedidos = db.pedidos.filter((p) => p.id !== pedido.id);
            salvarBanco(db);
            definirFlash('Item removido. O pedido ficou vazio e saiu da separação.');
            window.location.href = 'separacao.html';
            return;
        }
        salvarBanco(db);
        mostrarToast('Item removido da separação.');
        renderizar();
    }

    document.getElementById('formVolumes').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const v = Number(inputVolumes.value);
        if (!v || v < 1) {
            mostrarToast('Informe um número de volumes maior que zero.', 'erro');
            return;
        }
        pedido.volumes = v;
        if (pedido.status === 'separado') pedido.status = 'pronto_envio';
        salvarBanco(db);
        fecharModal(modalVolumes);
        mostrarToast('Volumes atualizados.');
        renderizar();
    });

    renderizar();
}

/* TELA: Expedição */
function iniciarExpedicao() {
    if (!exigirPermissao('expedicao')) return;
    montarLayout();

    const db = lerBanco();
    const ordem = { pronto_envio: 1, separado: 2, enviado: 3 };
    const tbody = document.getElementById('tbodyExpedicao');

    function renderizar() {
        const lista = db.pedidos
            .filter((p) => ['separado', 'pronto_envio', 'enviado'].includes(p.status))
            .sort((a, b) => ordem[a.status] - ordem[b.status]);

        if (!lista.length) {
            tbody.innerHTML = '<tr><td colspan="6">Nenhum pedido separado ainda.</td></tr>';
            return;
        }

        tbody.innerHTML = lista.map((p) => {
            let acaoHtml = '&#10004;';
            if (p.status === 'pronto_envio') {
                acaoHtml = `<button type="button" class="btn btn-verde" data-enviar="${p.id}" data-num="${escapar(p.numero)}">Marcar como enviado</button>`;
            } else if (p.status === 'separado') {
                acaoHtml = `<a href="pedido.html?id=${p.id}" class="btn btn-cinza">Informar volumes</a>`;
            }

            return `
                <tr>
                    <td data-rotulo="Nº Pedido">${escapar(p.numero)}</td>
                    <td data-rotulo="Destinatário">${escapar(p.destinatario)}</td>
                    <td data-rotulo="Transportadora">${escapar(p.transportadora)}</td>
                    <td data-rotulo="Volumes">${p.volumes || '—'}</td>
                    <td data-rotulo="Status"><span class="status status-${p.status}">${STATUS_PEDIDO[p.status]}</span></td>
                    <td>${acaoHtml}</td>
                </tr>
            `;
        }).join('');

        tbody.querySelectorAll('[data-enviar]').forEach((btn) => {
            btn.addEventListener('click', () => {
                confirmarAcao(`Confirmar o envio do pedido ${btn.dataset.num}?`, () => {
                    const ped = db.pedidos.find((x) => x.id === Number(btn.dataset.enviar));
                    if (ped && ped.status === 'pronto_envio') {
                        ped.status = 'enviado';
                        salvarBanco(db);
                        mostrarToast('Pedido marcado como enviado.');
                        renderizar();
                    }
                });
            });
        });
    }

    renderizar();
}

/* TELA: Configurações */
function iniciarConfiguracoes() {
    const sessao = exigirLogin();
    if (!sessao) return;
    montarLayout();

    const db = lerBanco();
    const usuarioDb = db.usuarios.find((u) => u.id === sessao.id);

    const chaveTema = document.getElementById('trocarTema');
    chaveTema.checked = document.documentElement.dataset.theme !== 'claro';
    chaveTema.addEventListener('change', () => {
        const tema = chaveTema.checked ? 'escuro' : 'claro';
        document.documentElement.dataset.theme = tema;
        try { localStorage.setItem('tema', tema); } catch (e) {}
    });

    const inputNome = document.getElementById('perfilNome');
    inputNome.value = sessao.nome;
    document.getElementById('formNome').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const novoNome = inputNome.value.trim();
        if (!novoNome) {
            mostrarToast('O nome não pode ficar vazio.', 'erro');
            return;
        }
        if (usuarioDb) usuarioDb.nome = novoNome;
        salvarBanco(db);
        salvarSessao({ ...sessao, nome: novoNome });
        mostrarToast('Nome alterado.');
    });

    document.getElementById('formSenha').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const f = ev.target;
        const atual = f.elements.atual.value;
        const nova = f.elements.nova.value;
        const confirmar = f.elements.confirmar.value;

        if (!usuarioDb || usuarioDb.senha !== atual) {
            mostrarToast('Senha atual incorreta.', 'erro');
        } else if (nova.length < 6) {
            mostrarToast('A nova senha precisa ter pelo menos 6 caracteres.', 'erro');
        } else if (nova !== confirmar) {
            mostrarToast('A confirmação não confere com a nova senha.', 'erro');
        } else {
            usuarioDb.senha = nova;
            salvarBanco(db);
            f.reset();
            mostrarToast('Senha alterada.');
        }
    });

    if (pode('admin')) {
        document.getElementById('blocoAdmin').hidden = false;
    }
}

/* TELA: Gerenciar Usuários */
function iniciarUsuarios() {
    const eu = exigirPermissao('admin');
    if (!eu) return;
    montarLayout();

    const db = lerBanco();
    const tbody = document.getElementById('tbodyUsuarios');

    function renderizar() {
        const lista = [...db.usuarios].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
        tbody.innerHTML = lista.map((u) => `
            <tr>
                <td><input type="checkbox" name="ids" value="${u.id}" aria-label="Selecionar ${escapar(u.nome)}" ${u.id === eu.id ? 'disabled' : ''}></td>
                <td data-rotulo="Nome">${escapar(u.nome)}</td>
                <td data-rotulo="Email">${escapar(u.email)}</td>
                <td data-rotulo="Cargo">${escapar(u.cargo)}</td>
                <td><a href="usuario_form.html?id=${u.id}" class="txt-azul">editar</a></td>
            </tr>
        `).join('');
    }

    document.getElementById('btnExcluirUsuarios').addEventListener('click', () => {
        const marcados = [...tbody.querySelectorAll('input[name="ids"]:checked')].map((c) => Number(c.value));
        if (!marcados.length) {
            mostrarToast('Selecione ao menos um usuário (você não pode excluir a si mesmo).', 'erro');
            return;
        }
        confirmarAcao('Você confirma a remoção do(s) usuário(s) selecionado(s)?', () => {
            db.usuarios = db.usuarios.filter((u) => !marcados.includes(u.id));
            salvarBanco(db);
            mostrarToast(`${marcados.length} usuário(s) excluído(s).`);
            renderizar();
        });
    });

    renderizar();
}

/* TELA: Adicionar / Editar Usuário */
function iniciarUsuarioForm() {
    const eu = exigirPermissao('admin');
    if (!eu) return;
    montarLayout();

    const db = lerBanco();
    const id = Number(paramUrl('id') || 0);
    const form = document.getElementById('formUsuario');
    const errosBox = document.getElementById('errosUsuario');

    form.elements.cargo.innerHTML = Object.keys(PERMISSOES)
        .map((c) => `<option>${c}</option>`).join('');

    let editando = null;
    if (id) {
        editando = db.usuarios.find((u) => u.id === id);
        if (!editando) {
            definirFlash('Usuário não encontrado.', 'erro');
            window.location.replace('usuarios.html');
            return;
        }
        document.title = 'Editar usuário | StockControl';
        document.getElementById('tituloUsuarioForm').textContent = 'Editar usuário';
        document.getElementById('btnSalvarUsuario').textContent = 'Salvar';
        document.getElementById('dicaSenhaOpcional').hidden = false;
        form.elements.senha.required = false;
        form.elements.confirmar.required = false;

        form.elements.nome.value = editando.nome;
        form.elements.email.value = editando.email;
        form.elements.telefone.value = editando.telefone || '';
        form.elements.cargo.value = editando.cargo;
    } else {
        form.elements.cargo.value = 'Vendedor';
    }

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        errosBox.innerHTML = '';

        const nome = form.elements.nome.value.trim();
        const email = form.elements.email.value.trim();
        const telefone = form.elements.telefone.value.trim();
        const cargo = form.elements.cargo.value;
        const senha = form.elements.senha.value;
        const confirmar = form.elements.confirmar.value;

        const erros = [];
        if (!nome) erros.push('Informe o nome.');
        if (!email.includes('@')) erros.push('E-mail inválido.');
        if (!id || senha !== '') {
            if (senha.length < 6) erros.push('A senha precisa ter pelo menos 6 caracteres.');
            if (senha !== confirmar) erros.push('As senhas não conferem.');
        }
        if (db.usuarios.some((u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== id)) {
            erros.push('Este e-mail já está cadastrado.');
        }

        if (erros.length) {
            errosBox.innerHTML = erros.map((e) => `<p class="alerta-erro">${escapar(e)}</p>`).join('');
            return;
        }

        confirmarAcao(`Você deseja salvar o usuário (${editando ? editando.nome : 'novo'})?`, () => {
            if (editando) {
                editando.nome = nome;
                editando.email = email;
                editando.telefone = telefone;
                editando.cargo = cargo;
                if (senha !== '') editando.senha = senha;
                if (editando.id === eu.id) salvarSessao(editando);
                definirFlash('Usuário atualizado.');
            } else {
                db.usuarios.push({ id: proximoId(db, 'usuarios'), nome, email, telefone, cargo, senha });
                definirFlash('Usuário adicionado.');
            }
            salvarBanco(db);
            window.location.href = 'usuarios.html';
        });
    });
}

/* TELA: Gerenciar Categorias */
function iniciarCategorias() {
    if (!exigirPermissao('admin')) return;
    montarLayout();

    const db = lerBanco();
    const container = document.getElementById('listaCategorias');

    function renderizar() {
        const ordenadas = [...db.categorias].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
        if (!ordenadas.length) {
            container.innerHTML = '<p class="vazio">Nenhuma categoria cadastrada.</p>';
            return;
        }
        container.innerHTML = ordenadas.map((c) => {
            const total = db.produtos.filter((p) => p.categoria_id === c.id).length;
            return `
                <label class="check">
                    <input type="checkbox" name="catIds" value="${c.id}">
                    ${escapar(c.nome)} <small>(${total} produtos)</small>
                </label>
            `;
        }).join('');
    }

    document.getElementById('btnExcluirCategorias').addEventListener('click', () => {
        const ids = [...container.querySelectorAll('input[name="catIds"]:checked')].map((c) => Number(c.value));
        if (!ids.length) {
            mostrarToast('Selecione ao menos uma categoria.', 'erro');
            return;
        }
        confirmarAcao('Você confirma a remoção da(s) categoria(s) selecionada(s)?', () => {
            db.categorias = db.categorias.filter((c) => !ids.includes(c.id));
            db.produtos.forEach((p) => {
                if (ids.includes(p.categoria_id)) p.categoria_id = null;
            });
            salvarBanco(db);
            mostrarToast(`${ids.length} categoria(s) removida(s).`);
            renderizar();
        });
    });

    renderizar();
}

/* TELA: Adicionar Categoria */
function iniciarCategoriaNova() {
    if (!exigirPermissao('admin')) return;
    montarLayout();

    const db = lerBanco();
    document.getElementById('formCategoriaNova').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const inputs = [...ev.target.querySelectorAll('input[name="nomes"]')];
        const nomes = inputs.map((i) => i.value.trim()).filter(Boolean);
        if (!nomes.length) return;

        confirmarAcao('Você deseja adicionar as categorias digitadas?', () => {
            let adicionadas = 0;
            nomes.forEach((nome) => {
                const jaExiste = db.categorias.some((c) => c.nome.toLowerCase() === nome.toLowerCase());
                if (!jaExiste) {
                    db.categorias.push({ id: proximoId(db, 'categorias'), nome });
                    adicionadas++;
                }
            });
            salvarBanco(db);
            definirFlash(`${adicionadas} categoria(s) adicionada(s).`, adicionadas ? 'sucesso' : 'erro');
            window.location.href = 'categorias.html';
        });
    });
}

/* TELA: Histórico de Atividades */
function iniciarHistorico() {
    if (!exigirPermissao('admin')) return;
    montarLayout();

    const db = lerBanco();
    const tbody = document.getElementById('tbodyHistorico');
    const lista = [...db.historico_login]
        .sort((a, b) => new Date(b.logou_em) - new Date(a.logou_em))
        .slice(0, 50);

    tbody.innerHTML = lista.map((h) => {
        const u = db.usuarios.find((x) => x.id === h.usuario_id);
        return `
            <tr>
                <td data-rotulo="Nome">${escapar(u ? u.nome : '—')}</td>
                <td data-rotulo="Cargo">${escapar(u ? u.cargo : '—')}</td>
                <td data-rotulo="Logou">${dataBR(h.logou_em, true)}</td>
            </tr>
        `;
    }).join('');
}

/* TELA: Suporte */
function iniciarSuporte() {
    if (!exigirPermissao('suporte')) return;
    montarLayout();
}

/* ---------------- 4. Inicialização ---------------- */
const CONTROLADORES = {
    login:          iniciarLogin,
    inicio:         iniciarPainel,
    produtos:       iniciarProdutos,
    produto:        iniciarProdutoForm,
    local:          iniciarLocal,
    vendas:         iniciarVendas,
    separacao:      iniciarSeparacao,
    pedido:         iniciarPedido,
    expedicao:      iniciarExpedicao,
    configuracoes:  iniciarConfiguracoes,
    usuarios:       iniciarUsuarios,
    usuario_form:   iniciarUsuarioForm,
    categorias:     iniciarCategorias,
    categoria_nova: iniciarCategoriaNova,
    historico:      iniciarHistorico,
    suporte:        iniciarSuporte
};

const telaAtual = document.body.dataset.tela;
if (telaAtual && CONTROLADORES[telaAtual]) {
    CONTROLADORES[telaAtual]();
}
ativarComportamentosGlobais();

if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
}
