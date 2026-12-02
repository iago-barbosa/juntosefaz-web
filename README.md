# Hatake Prints Web

Front-end da loja de produtos impressos em 3D, com pagamento via Pix pelo gateway Junto Se Faz.

> Deploy: [juntosefaz-web.vercel.app](https://juntosefaz-web.vercel.app)

> **A documentação completa do desafio** (objetivo, gateway, explicação da integração, funcionalidades, variáveis do back e uso de IA) **está no README da API:** [juntosefaz-api](https://github.com/iago-barbosa/juntosefaz-api)

## Tecnologias

| Camada     | Tecnologia                    |
| ---------- | ----------------------------- |
| Framework  | Next.js 16 (App Router)       |
| Biblioteca | React 19 + TypeScript         |
| Estilo     | Tailwind CSS 4                |
| QR Code    | qrcode.react                  |
| CEP        | ViaCEP (consulta de endereço) |

## Como rodar

**Pré-requisito:** a API rodando (veja o README da API).

```
# 1. Clonar e instalar
git clone https://github.com/iago-barbosa/juntosefaz-web.git
cd juntosefaz-web
npm install

# 2. Variáveis de ambiente
cp .env.example .env.local

# 3. Rodar em desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.

## Variáveis de ambiente

| Variável              | Descrição       | Exemplo                     |
| --------------------- | --------------- | --------------------------- |
| `NEXT_PUBLIC_API_URL` | URL base da API | `http://localhost:3003/api` |

## Páginas

| Rota             | Descrição                                                     |
| ---------------- | ------------------------------------------------------------- |
| `/`              | Catálogo de produtos                                          |
| `/products/[id]` | Detalhe do produto                                            |
| `/cart`          | Carrinho (salvo no navegador)                                 |
| `/cart/checkout` | Endereço com busca por CEP, frete e criação do pedido         |
| `/orders/[id]`   | Pix (QR Code e copia e cola), status e simulação do pagamento |
