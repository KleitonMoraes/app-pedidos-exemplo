# Doce Encanto — App de Pedidos de Natal 🎄

Aplicativo web de pedidos para uma confeitaria fictícia de São José dos Pinhais, PR.
Projeto de exemplo, feito para mostrar a clientes como funciona um app de pedidos
simples — e para vender como serviço.

## O que o app faz

- **Catálogo de Natal** com 9 produtos (chocotone, panetone, bolo red velvet,
  bolos, brigadeiros, pudim e kit da ceia), preços em R$, filtro por categoria
  e contagem regressiva para o fim das encomendas (24/12/2026).
- **Sacola** com quantidades e total, incluindo taxa de entrega de R$ 7,00
  (a retirada na loja é grátis).
- **Checkout** com nome, WhatsApp, endereço, entrega ou retirada, dia e
  horário, e pagamento (Pix, cartão ou dinheiro). Ao enviar, o app gera o
  resumo do pedido e abre o WhatsApp da loja com a mensagem pronta.
- **Pedidos da loja**: aba que mostra os pedidos registrados, salvos no
  navegador (localStorage), com avanço de status: novo → em preparo →
  pronto → entregue.

## Como abrir

É só abrir o arquivo `index.html` no navegador do celular ou do computador.
Não precisa instalar nada, não precisa de servidor e não tem build:

1. Baixe ou copie esta pasta para o celular/computador.
2. Toque duas vezes em `index.html` (ou abra com o navegador).
3. Pronto — o app abre direto.

> Dica: também funciona hospedando a pasta em qualquer hospedagem estática
> (GitHub Pages, Netlify, etc.) — basta subir os arquivos.

## Como trocar o número de WhatsApp da loja

⚠️ O app vem com um **número de demonstração** (exemplo), que não pertence a
ninguém: `(41) 99999-9999`.

Para colocar o número real da loja:

1. Abra o arquivo `app.js`.
2. No topo do arquivo, encontre esta linha:

```js
const WHATSAPP_LOJA = "5541999999999";
```

3. Troque o valor pelo número real da loja, no formato internacional, sem
   espaços, parênteses ou traço: `55` (Brasil) + DDD + número.
   Exemplo, para (41) 98765-4321:

```js
const WHATSAPP_LOJA = "5541987654321";
```

4. Salve o arquivo. Pronto — o botão "Mandar resumo no WhatsApp da loja"
   passa a abrir a conversa com o número certo.

## Arquivos

- `index.html` — estrutura da página (catálogo, sacola, checkout e pedidos).
- `style.css` — visual do app (cores de Natal, layout para celular).
- `app.js` — catálogo, sacola, checkout, pedidos e contagem regressiva.
- `README.md` — este arquivo.

## Observação

Os produtos, preços e a loja "Doce Encanto" são fictícios e servem apenas
como demonstração. Os pedidos ficam salvos somente no aparelho onde foram
feitos (localStorage do navegador) — não há servidor nem banco de dados.
