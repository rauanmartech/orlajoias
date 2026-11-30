# Orla Joalheria

Catálogo responsivo de seis joias com galerias de três fotos, busca, filtros e sacola. No desktop, os três destaques aparecem juntos. No celular, os destaques usam fotografias panorâmicas próprias, com navegação por gesto ou pelos indicadores.

## Executar localmente

Use Node.js 22.12 ou superior e npm. Na raiz do projeto, execute

```sh
npm ci
npm run dev
```

Para conferir a versão de produção, execute

```sh
npm run build
npm run preview
```

O Vite gera o site estático em `dist/`. As fotos, o monograma e as fontes são servidos pelo próprio site.

## Publicar pelo GitHub e pela Vercel

1. Extraia o pacote e coloque seu conteúdo em um repositório GitHub. O arquivo `package.json` deve ficar na raiz do repositório.
2. Na Vercel, importe esse repositório como um novo projeto.
3. Use o preset **Vite**, o comando de build **npm run build** e o diretório de saída **dist**. Esses valores já estão definidos em `vercel.json`.
4. Faça o deploy. O projeto pode ser publicado sem variáveis de ambiente.

## Atualizar o catálogo

- **Peças e preços** — Edite `src/catalog.js`. Os valores são inteiros em centavos. Por exemplo, `18900` aparece como R$ 189,00. Os nomes, descrições e preços iniciais são demonstrativos.
- **Fotografias das peças** — Em `public/images/produtos/`, cada peça tem os arquivos `<id>-studio.webp`, `<id>-tecido.webp` e `<id>-uso.webp`. O ID corresponde ao cadastro em `src/catalog.js`.
- **Destaques** — As imagens para desktop e celular ficam em `public/images/editorial/`. Os textos e as associações com as seleções ficam em `index.html`.
- **Identidade** — O monograma exibido é `public/monograma.webp`. O original vetorial editável está em `src/brand/monograma.svg`.
- **Estilo e comportamento** — `src/style.css` controla os layouts. `src/main.js` controla a galeria, a ordenação, a busca e a sacola.

## Pedidos

Adicionar uma joia abre a sacola. A pessoa pode ajustar as quantidades, remover peças ou continuar escolhendo. A sacola fica salva no navegador.

**Enviar pedido pelo WhatsApp** abre uma conversa com **+55 71 98378-9492** e preenche a mensagem com nomes, quantidades, preços unitários, subtotais e total. A pessoa confirma o envio no próprio WhatsApp.

# orlajoias
