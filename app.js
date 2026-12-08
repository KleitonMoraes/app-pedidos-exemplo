/* Doce Encanto — App de Pedidos de Natal
   JavaScript simples, sem frameworks. Os dados ficam no navegador (localStorage). */

// ============================================================
// ⚠️ NÚMERO DE WHATSAPP DA LOJA — TROQUE AQUI
// Este é um NÚMERO DE DEMONSTRAÇÃO (exemplo), no formato internacional:
// 55 (Brasil) + 41 (DDD Curitiba/São José dos Pinhais) + 99999-9999.
// Para usar o número real da loja, troque apenas o valor abaixo.
// Ex.: const WHATSAPP_LOJA = "5541987654321";
// ============================================================
const WHATSAPP_LOJA = "5541999999999";

// Fim das encomendas de Natal
const FIM_ENCOMENDAS = new Date("2026-12-24T23:59:59-03:00");
const TAXA_ENTREGA = 7.00;

// Catálogo de Natal — 9 produtos
const PRODUTOS = [
  { id: 1, nome: "Chocotone Trufado", categoria: "Chocotones", preco: 89.90, emoji: "🍫", descricao: "Chocotone com recheio de trufa de chocolate, 750 g." },
  { id: 2, nome: "Chocotone de Brigadeiro", categoria: "Chocotones", preco: 79.90, emoji: "🍫", descricao: "Chocotone com brigadeiro cremoso e granulado, 750 g." },
  { id: 3, nome: "Panetone Artesanal", categoria: "Panetones", preco: 59.90, emoji: "🎄", descricao: "Panetone artesanal com frutas cristalizadas, 500 g." },
  { id: 4, nome: "Panetone de Doce de Leite", categoria: "Panetones", preco: 69.90, emoji: "🎄", descricao: "Panetone recheado com doce de leite, 500 g." },
  { id: 5, nome: "Bolo Red Velvet", categoria: "Bolos", preco: 119.90, emoji: "🍰", descricao: "Bolo red velvet com cream cheese, serve até 12 fatias." },
  { id: 6, nome: "Bolo de Chocolate Natalino", categoria: "Bolos", preco: 99.90, emoji: "🍰", descricao: "Bolo de chocolate com cobertura e enfeites de Natal." },
  { id: 7, nome: "Caixa de Brigadeiros (12 un.)", categoria: "Doces", preco: 39.90, emoji: "🍬", descricao: "12 brigadeiros gourmet em caixa para presente." },
  { id: 8, nome: "Pudim de Leite Condensado", categoria: "Doces", preco: 49.90, emoji: "🍮", descricao: "Pudim lisinho com calda de caramelo, 1 kg." },
  { id: 9, nome: "Kit da Ceia", categoria: "Kits", preco: 189.90, emoji: "🎁", descricao: "Chocotone + panetone + 12 brigadeiros + pudim. O kit completo da ceia." }
];

const STATUS = ["novo", "em preparo", "pronto", "entregue"];
const CHAVE_PEDIDOS = "doceEncantoPedidos";
const CHAVE_SACOLA = "doceEncantoSacola";

let sacola = JSON.parse(localStorage.getItem(CHAVE_SACOLA) || "{}");
let categoriaAtiva = "todos";

function moeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function carregarPedidos() {
  return JSON.parse(localStorage.getItem(CHAVE_PEDIDOS) || "[]");
}
function salvarPedidos(pedidos) {
  localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(pedidos));
}
function salvarSacola() {
  localStorage.setItem(CHAVE_SACOLA, JSON.stringify(sacola));
}

// ---------- Contagem regressiva ----------
function atualizarContagem() {
  const agora = new Date();
  const diff = FIM_ENCOMENDAS - agora;
  const el = document.getElementById("contagem-tempo");
  if (diff <= 0) {
    el.textContent = "Encomendas encerradas em 24/12/2026";
    return;
  }
  const dias = Math.floor(diff / 86400000);
  const horas = Math.floor(diff / 3600000) % 24;
  const minutos = Math.floor(diff / 60000) % 60;
  const segundos = Math.floor(diff / 1000) % 60;
  el.textContent = `${dias}d ${horas}h ${minutos}m ${segundos}s para o fim das encomendas`;
}
atualizarContagem();
setInterval(atualizarContagem, 1000);

// ---------- Abas ----------
document.querySelectorAll(".aba").forEach(botao => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".aba").forEach(b => b.classList.remove("ativa"));
    document.querySelectorAll(".painel").forEach(p => p.classList.remove("ativo"));
    botao.classList.add("ativa");
    document.getElementById("aba-" + botao.dataset.aba).classList.add("ativo");
    if (botao.dataset.aba === "pedidos") renderizarPedidos();
  });
});

// ---------- Catálogo ----------
function renderizarCatalogo() {
  const grade = document.getElementById("grade-produtos");
  const lista = PRODUTOS.filter(p => categoriaAtiva === "todos" || p.categoria === categoriaAtiva);
  grade.innerHTML = lista.map(p => `
    <article class="cartao">
      <div class="emoji">${p.emoji}</div>
      <h3>${p.nome}</h3>
      <span class="categoria">${p.categoria}</span>
      <p class="descricao">${p.descricao}</p>
      <span class="preco">${moeda(p.preco)}</span>
      <button class="botao botao-principal" onclick="adicionarNaSacola(${p.id})">Adicionar</button>
    </article>
  `).join("");
}

document.querySelectorAll(".filtro").forEach(botao => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    categoriaAtiva = botao.dataset.categoria;
    renderizarCatalogo();
  });
});

// ---------- Sacola ----------
function totalItens() {
  return Object.values(sacola).reduce((s, q) => s + q, 0);
}
function subtotal() {
  return PRODUTOS.reduce((s, p) => s + (sacola[p.id] || 0) * p.preco, 0);
}
function ehEntrega() {
  const marcado = document.querySelector('input[name="entrega"]:checked');
  return marcado ? marcado.value === "entrega" : true;
}

function adicionarNaSacola(id) {
  sacola[id] = (sacola[id] || 0) + 1;
  salvarSacola();
  renderizarSacola();
}

function alterarQuantidade(id, delta) {
  sacola[id] = (sacola[id] || 0) + delta;
  if (sacola[id] <= 0) delete sacola[id];
  salvarSacola();
  renderizarSacola();
}

function renderizarSacola() {
  document.getElementById("badge-sacola").textContent = totalItens();
  const lista = document.getElementById("itens-sacola");
  const ids = Object.keys(sacola);
  if (ids.length === 0) {
    lista.innerHTML = '<p class="vazio">Sua sacola está vazia. Escolha um produto no catálogo. 🎄</p>';
  } else {
    lista.innerHTML = ids.map(id => {
      const p = PRODUTOS.find(prod => prod.id === Number(id));
      const qtd = sacola[id];
      return `
        <div class="item-sacola">
          <span style="font-size:1.6rem">${p.emoji}</span>
          <div class="info">
            <strong>${p.nome}</strong>
            <span>${moeda(p.preco)} cada — ${moeda(p.preco * qtd)}</span>
          </div>
          <div class="quantidade">
            <button type="button" onclick="alterarQuantidade(${p.id}, -1)" aria-label="Diminuir">−</button>
            <span>${qtd}</span>
            <button type="button" onclick="alterarQuantidade(${p.id}, 1)" aria-label="Aumentar">+</button>
          </div>
        </div>`;
    }).join("");
  }
  const taxa = ids.length === 0 ? 0 : (ehEntrega() ? TAXA_ENTREGA : 0);
  document.getElementById("resumo-sacola").innerHTML = `
    <p><span>Subtotal</span><strong>${moeda(subtotal())}</strong></p>
    <p><span>Taxa de entrega</span><strong>${ehEntrega() ? moeda(TAXA_ENTREGA) : "Grátis (retirada)"}</strong></p>
    <p class="total"><span>Total</span><strong>${moeda(subtotal() + taxa)}</strong></p>`;
}

document.querySelectorAll('input[name="entrega"]').forEach(radio => {
  radio.addEventListener("change", () => {
    const endereco = document.getElementById("campo-endereco");
    const rotulo = document.getElementById("rotulo-endereco");
    const ehRetirada = radio.value === "retirada";
    rotulo.style.display = ehRetirada ? "none" : "block";
    endereco.required = !ehRetirada;
    renderizarSacola();
  });
});
document.getElementById("campo-endereco").required = true;

// ---------- Checkout ----------
document.getElementById("form-checkout").addEventListener("submit", evento => {
  evento.preventDefault();
  if (totalItens() === 0) {
    alert("Sua sacola está vazia. Adicione um produto no catálogo antes de enviar o pedido.");
    return;
  }

  const nome = document.getElementById("campo-nome").value.trim();
  const whatsapp = document.getElementById("campo-whatsapp").value.trim();
  const tipo = ehEntrega() ? "Entrega em casa" : "Retirada na loja";
  const endereco = ehEntrega() ? document.getElementById("campo-endereco").value.trim() : "—";
  const dia = document.getElementById("campo-dia").value;
  const horario = document.getElementById("campo-horario").value;
  const pagamento = document.querySelector('input[name="pagamento"]:checked').value;
  const taxa = ehEntrega() ? TAXA_ENTREGA : 0;
  const total = subtotal() + taxa;

  const itens = Object.keys(sacola).map(id => {
    const p = PRODUTOS.find(prod => prod.id === Number(id));
    return { nome: p.nome, quantidade: sacola[id], preco: p.preco };
  });

  const pedidos = carregarPedidos();
  const numero = pedidos.length + 1;
  const pedido = {
    numero,
    data: new Date().toISOString(),
    cliente: nome,
    whatsapp,
    tipo,
    endereco,
    dia,
    horario,
    pagamento,
    itens,
    taxa,
    total,
    status: "novo"
  };
  pedidos.push(pedido);
  salvarPedidos(pedidos);

  const linhasItens = itens.map(i => `• ${i.quantidade}x ${i.nome} — ${moeda(i.preco * i.quantidade)}`).join("\n");
  const diaFormatado = dia ? dia.split("-").reverse().join("/") : "—";
  const resumo = `🎄 *Novo pedido — Doce Encanto*\n` +
    `Pedido #${numero}\n\n` +
    `${linhasItens}\n\n` +
    `Subtotal: ${moeda(subtotal())}\n` +
    `Taxa de entrega: ${ehEntrega() ? moeda(taxa) : "Grátis (retirada)"}\n` +
    `*Total: ${moeda(total)}*\n\n` +
    `Cliente: ${nome}\n` +
    `WhatsApp: ${whatsapp}\n` +
    `${tipo}${ehEntrega() ? "\nEndereço: " + endereco : ""}\n` +
    `Dia: ${diaFormatado} — ${horario}\n` +
    `Pagamento: ${pagamento}`;

  document.getElementById("confirmacao-texto").textContent =
    `Pedido #${numero} registrado! Total: ${moeda(total)}. Toque no botão abaixo para mandar o resumo no WhatsApp da loja.`;
  document.getElementById("resumo-pedido").textContent = resumo;
  document.getElementById("botao-whatsapp").href =
    `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(resumo)}`;
  document.getElementById("confirmacao").hidden = false;
  document.getElementById("confirmacao").scrollIntoView({ behavior: "smooth" });

  sacola = {};
  salvarSacola();
  renderizarSacola();
  document.getElementById("form-checkout").reset();
  document.getElementById("campo-endereco").required = true;
  document.getElementById("rotulo-endereco").style.display = "block";
});

// ---------- Pedidos da loja ----------
function avancarStatus(numero) {
  const pedidos = carregarPedidos();
  const pedido = pedidos.find(p => p.numero === numero);
  if (!pedido) return;
  const indice = STATUS.indexOf(pedido.status);
  if (indice < STATUS.length - 1) {
    pedido.status = STATUS[indice + 1];
    salvarPedidos(pedidos);
    renderizarPedidos();
  }
}

function renderizarPedidos() {
  const lista = document.getElementById("lista-pedidos");
  const pedidos = carregarPedidos();
  if (pedidos.length === 0) {
    lista.innerHTML = '<p class="vazio">Nenhum pedido ainda. Os pedidos feitos no checkout aparecem aqui. 📋</p>';
    return;
  }
  lista.innerHTML = pedidos.slice().reverse().map(p => {
    const itens = p.itens.map(i => `• ${i.quantidade}x ${i.nome} — ${moeda(i.preco * i.quantidade)}`).join("\n");
    const dia = p.dia ? p.dia.split("-").reverse().join("/") : "—";
    const podeAvancar = p.status !== "entregue";
    const proximo = podeAvancar ? STATUS[STATUS.indexOf(p.status) + 1] : "";
    return `
      <article class="pedido">
        <strong>Pedido #${p.numero}</strong>
        <span class="status ${p.status.replace(" ", "-")}">${p.status}</span>
        <p class="detalhes">${itens}
Total: ${moeda(p.total)} — ${p.pagamento}
${p.cliente} (${p.whatsapp}) — ${p.tipo}
${p.tipo === "Entrega em casa" ? "Endereço: " + p.endereco + "\n" : ""}Dia: ${dia} — ${p.horario}</p>
        ${podeAvancar
          ? `<button class="botao botao-secundario" onclick="avancarStatus(${p.numero})">Avançar para “${proximo}”</button>`
          : `<p class="texto-mutado">✅ Pedido entregue.</p>`}
      </article>`;
  }).join("");
}

// ---------- Inicialização ----------
renderizarCatalogo();
renderizarSacola();
renderizarPedidos();
