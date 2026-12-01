# StockControl — Controle Inteligente de Estoque

Sistema web desenvolvido **100% em HTML5, CSS3 e JavaScript puro (Vanilla JS)**, sem frameworks e sem necessidade de servidor backend ou banco externo.
Os dados ficam salvos diretamente no navegador (`localStorage`), já pré-carregados com dados de demonstração, e o sistema também pode ser instalado como aplicativo (**PWA**).

Grupo: Vitor Pereira, Felipe Ecel, Gustavo G — SENAI, Técnico em Informática.

---

## 1. Como rodar

Não precisa instalar XAMPP, PHP ou MySQL!

- **Opção 1 (Direto):** dê dois cliques no arquivo `login.html` (ou `index.html`) para abrir direto no navegador.
- **Opção 2 (VS Code Live Server / PWA):** clique com o botão direito em `login.html` → **Open with Live Server**.

### Usuários de demonstração (senha de todos: `123456`)

Na própria tela de login você também pode clicar nos botões rápidos de cargo para preencher automaticamente:

| E-mail               | Cargo      | O que ele acessa                                       |
|----------------------|------------|--------------------------------------------------------|
| `gerente@gmail.com`    | Gerente    | Tudo, inclusive Configurações Avançadas (usuários/tags) |
| `supervisor@gmail.com` | Supervisor | Vendas, Cadastros, Separação, Expedição, Suporte       |
| `estoquista@gmail.com` | Estoquista | Cadastros, Separação, Expedição, Suporte               |
| `vendedor@gmail.com`   | Vendedor   | Vendas, Suporte                                        |
| `assistente@gmail.com` | Assistente | Separação, Expedição, Suporte                          |

---

## 2. Estrutura do Projeto

```text
├── assets/
│   ├── css/style.css     → Visual completo (tema escuro/claro + responsivo mobile)
│   ├── js/dados.js       → Banco local (localStorage), sessão, permissões e utilitários
│   ├── js/app.js         → Layout dinâmico, modais, toasts e lógica de todas as telas
│   ├── img/logo.png      → Logotipo oficial StockControl
│   └── icons/            → Ícones do PWA (192x192 e 512x512)
├── login.html            → Login com "Lembrar-me", mostrar senha e atalhos de cargo
├── index.html            → Painel inicial com indicadores e últimas movimentações
├── produtos.html         → Lista e busca de produtos (Feitos, Rascunhos, Estoque Baixo)
├── produto.html          → Cadastro/edição de produto com upload de foto e exclusão
├── local.html            → Busca rápida de endereço/corredor do produto no estoque
├── vendas.html           → Criação de novos pedidos
├── separacao.html        → Fila de pedidos por etapa (Em separação / Separado / Pronto)
├── pedido.html           → Dados da nota fiscal, baixa de estoque e atualização de volumes
├── expedicao.html        → Despacho final de pedidos prontos para envio
├── configuracoes.html    → Tema claro/escuro, perfil, senha e restauração dos dados demo
├── usuarios.html         → Listagem e exclusão de usuários (Gerente)
├── usuario_form.html     → Cadastro e edição de usuários (Gerente)
├── categorias.html       → Listagem e exclusão de categorias (Gerente)
├── categoria_nova.html   → Adição de novas categorias (Gerente)
├── historico.html        → Histórico de logins no sistema (Gerente)
└── suporte.html          → Perguntas frequentes (FAQ) e contato
```

---

## 3. Fluxo completo para testar

1. Abra `login.html` e clique no atalho **Gerente** → **Entrar**.
2. Em **Cadastros → -Novo Produto**, cadastre um item (com foto opcional) e veja a entrada registrada no painel inicial.
3. Em **Vendas**, crie um pedido novo → ele vai automaticamente para **Separação**.
4. Em **Separação**, expanda o pedido → clique em **Abrir dados da nota**.
5. No botão **☰** do item:
   - Clique em **Separar pedido** (baixa o estoque automaticamente).
   - Clique em **Atualizar volumes** e informe a quantidade de caixas (muda para *pronto para envio*).
6. Vá em **Expedição** e clique em **Marcar como enviado**.
7. Em **Configurações**, alterne entre **Tema Escuro e Claro** ou clique em **Restaurar dados de exemplo** sempre que quiser zerar os testes.
