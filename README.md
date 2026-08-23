# Portfólio — João P. Vargas

Versão em Next.js preparada para desenvolvimento no VS Code e publicação na Vercel.

## Rodar no computador

1. Instale o Node.js 22 ou superior.
2. Abra esta pasta no VS Code.
3. Abra o terminal integrado e execute:

```bash
npm install
npm run dev
```

4. Acesse `http://localhost:3000`.

## Onde editar

- `app/page.tsx`: nome, textos, projetos, links, telefone, GitHub e LinkedIn.
- `app/globals.css`: cores, tamanhos, responsividade, animações e aparência.
- `app/layout.tsx`: título e descrição exibidos pelo navegador e buscadores.
- `public/`: imagens dos projetos, ícones e fontes.

Não existe `index.html` porque este projeto usa o App Router do Next.js. O equivalente à página inicial é `app/page.tsx`.

## Publicar no GitHub

Crie um repositório vazio no GitHub e execute:

```bash
git init
git add .
git commit -m "Meu portfolio"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```

## Publicar na Vercel

1. Entre em `vercel.com` com sua conta do GitHub.
2. Escolha **Add New → Project**.
3. Importe o repositório do portfólio.
4. A Vercel detectará o Next.js automaticamente.
5. Clique em **Deploy**.
