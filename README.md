# Movimento LEA — landing page

Página para a bio do Instagram. É um site simples (HTML, CSS e JavaScript), sem banco de dados e sem custo de hospedagem.

## Estrutura

```
movimento-lea/
├── index.html          textos e estrutura da página
├── README.md           este guia
├── css/style.css       cores, fontes e visual
├── js/script.js          LINKS dos formulários, do Drive e das redes
└── assets/
    ├── images/         logo-lea.png, banner-lea.jpg (topo), nossa-historia.jpg
    └── icons/          favicon.png (ícone da aba do navegador)
```

## 1. Colocar os links (o mais importante)

Abra `js/script.js`. No começo há um bloco `LINKS`. Cole cada link entre as aspas:

- `transporte`, `bpc`, `medicamentos`, `saude`: links públicos dos Google Forms.
- `drive`: pasta do Google Drive. `whatsapp`: convite do grupo.
- `instagram`, `youtube`, `email` (use `mailto:seuemail@exemplo.org`).

Link vazio = o botão mostra "Em breve" e as redes e o e-mail ficam escondidos. Para liberar o questionário de Saúde e Reabilitação, só preencha o link `saude`.

## 2. Mudar textos, cores e imagens

- **Textos:** edite `index.html`.
- **Cores e fontes:** edite as variáveis no começo de `css/style.css` (`--ink`, `--teal`, `--gold`...).
- **Imagens:** troque os arquivos de `assets/images/` mantendo o mesmo nome, ou mude o nome também no `index.html`.

## 3. Ver no computador

Dê dois cliques em `index.html`. As fontes (Google Fonts) só carregam com internet.

## 4. Publicar de graça (Cloudflare Pages)

1. Crie um repositório no GitHub e envie o conteúdo desta pasta (`index.html` na raiz).
2. Na Cloudflare: **Workers & Pages → Create → Pages → conectar ao Git** e escolha o repositório.
3. Framework preset: **None**. Build command: **vazio**. Build output directory: **/**.
4. Depois do primeiro deploy, copie o endereço `pages.dev` e coloque na bio do Instagram.

Cada alteração enviada ao GitHub publica a nova versão automaticamente. A interface da Cloudflare pode mudar; siga as instruções atuais dela.

## 5. Antes de divulgar

- Teste cada botão no celular, em janela anônima.
- Confira nos Google Forms: finalidade, aviso de privacidade, perguntas só do necessário, sem CPF, Cartão SUS, senhas nem laudos.
- Confira que as planilhas de respostas estão restritas à equipe.
- Nenhum dado pessoal de participante pode aparecer na página.
