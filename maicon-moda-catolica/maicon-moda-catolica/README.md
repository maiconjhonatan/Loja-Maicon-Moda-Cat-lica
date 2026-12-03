# Maicon Jhonatan | Moda Católica

Loja online em HTML, CSS e JavaScript puros (sem frameworks, sem internet para funcionar).
O cliente escolhe as camisetas e o pedido vai pronto para o seu WhatsApp.

## Como abrir no Visual Studio Code
1. Abra o VS Code e vá em **Arquivo > Abrir Pasta** e escolha `maicon-moda-catolica`.
2. Clique com o botão direito em `index.html` e em **Open with Live Server** (extensão "Live Server").
   Se não tiver a extensão, dê dois cliques em `index.html` e abra no navegador.

## Estrutura
- `index.html`: página inicial (links, como no bio.site) e catálogo (`#catalogo`).
- `css/style.css`: visual.
- `js/config.js`: **WhatsApp, Instagram, preço, links do grupo VIP e playlist, modelos e tabelas de medidas**.
- `js/produtos.js`: catálogo, um item por modelo; as cores ficam dentro de `cores`.
- `js/textos.js`: política de privacidade (LGPD) e termos de compra.
- `js/main.js`: lógica (filtros, busca, carrinho, mensagem do WhatsApp).
- `images/`: fotos das camisetas e logo.

## O que você mais vai editar
1. **Preço** (todas as peças têm o mesmo, hoje R$ 89,99): fica em `js/config.js`, em centavos (`PRICE=8999`). Para uma peça com preço diferente, coloque `pr:7990` nela em `produtos.js`.
2. **Grupo VIP e playlist**: em `js/config.js`, preencha `VIP` e `PL` com os links `https://...`.
3. **Nova camiseta**: copie a imagem para `images/` e copie uma linha de `produtos.js` como modelo.
   - `g`: categoria (`m` masculino, `f` feminino, `i` infantil, `u` unissex)
   - `t`: tom (`c` claras, `e` escuras, `ce` as duas)
   - `cores`: lista de cores; cada cor pode ter sua foto em `i`
   - `mod`: modelos disponíveis (se omitir, aparecem Oversized, Camiseta Básica e Baby Look)

## Segurança (resumo)
- Política de segurança de conteúdo (CSP) no `index.html`: só carrega arquivos do próprio projeto.
- Sem scripts dentro do HTML, sem cookies, sem rastreadores, sem servidor.
- Tudo que o cliente digita é limpo e validado antes de ir para a mensagem do WhatsApp.
- A carrinho fica só no aparelho do cliente (localStorage), com validação ao carregar.
- Aceite da política de privacidade (LGPD) obrigatório antes de enviar o pedido.

## Para colocar no ar
Hospede a pasta inteira em um serviço com HTTPS (Netlify, Vercel, GitHub Pages, etc.) e, se quiser, registre um domínio próprio.
O HTTPS e os cabeçalhos de segurança do servidor vêm da hospedagem.

## Pendências
- Fotos reais de algumas cores: onde aparece o aviso "Foto ilustrativa" a foto é de outra cor do mesmo modelo.
- Links do grupo VIP e da playlist.
