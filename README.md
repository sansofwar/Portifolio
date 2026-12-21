# Portfólio | Samuel Vitor

Site pessoal e portfólio de Samuel Vitor (GS Group), feito com Next.js 15, React 19, TypeScript e Tailwind CSS v4.

## Como rodar localmente

```bash
npm install
npm run dev
```

O app sobe em `http://localhost:3004`. No Windows, também dá para usar o `iniciar-portfolio.bat` (ou `.\iniciar-portfolio.bat --dry-run` para validar o ambiente sem abrir o servidor).

## Variáveis de ambiente

Copie `.env.example` para `.env.local` se quiser apontar os cards para URLs públicas das demos da GS Group. Sem elas, os links abrem o WhatsApp com mensagem pré-preenchida.

## Scripts

- `npm run dev`: servidor local na porta 3004
- `npm run build`: build de produção
- `npm run start`: sobe o build na porta 3004
- `npm run lint`: ESLint
- `npm run typecheck`: `tsc --noEmit`
