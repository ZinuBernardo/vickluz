// ===== Configuração =====
const WHATSAPP = "244958122909"; // 958 122 909 com o indicativo de Angola (+244)
const FEE_MIN = 1500; // taxa mínima de entrega ao domicílio (Kz)
const FEE_MAX = 3000; // taxa máxima de entrega ao domicílio (Kz)

const PRODUCTS = [
  {
    id: "kit-28-days",
    name: "Kit 28 Days Detox – Flat Tummy",
    badge: "Kit completo",
    price: 27500,
    images: ["img/kit-28-days-detox.jpg"],
    tagline: "Chá + cápsulas para secar a barriga e sentires-te mais leve.",
    whatIs:
      "Um kit detox para 28 dias que junta o Flat Tummy Tea (chá em saquetas) e as Flat Tummy Capsules (cápsulas). Os dois trabalham em conjunto como complemento a uma alimentação equilibrada e hábitos saudáveis.",
    whatDoes: [
      "Apoia a digestão e ajuda a aliviar o inchaço abdominal",
      "Ajuda na queima de gordura localizada e a secar a barriga",
      "Pode ajudar a eliminar líquidos retidos",
      "Contribui para uma rotina de controlo de peso",
    ],
    contains: "28 saquetas de chá + 1 frasco de cápsulas",
  },
  {
    id: "maca-plus",
    name: "Maca Plus 1500 MG",
    badge: "Mais vendido",
    price: 13000,
    images: ["img/maca-plus.jpg"],
    tagline: "Para afinação da cintura e aumento do rabo.",
    whatIs:
      "Um suplemento natural em gomas veganas com 1500 mg de uma combinação de plantas: Maca Root, Black Maca, Aguaje, Feno-grego, Tribulus e Dong Quai.",
    whatDoes: [
      "Ajuda no aumento do bumbum, pernas e anca",
      "Contribui para a definição da cintura",
      "Dá mais energia e disposição",
      "Valoriza as tuas curvas e a tua autoestima",
    ],
    contains: "60 gomas veganas",
  },
  {
    id: "gomas-glutationa",
    name: "Gomas para Clareamento da Pele",
    badge: "Pele radiante",
    price: 15000,
    images: ["img/gomas-glutationa.jpg"],
    tagline: "Glutationa em gomas para uma pele uniforme e luminosa.",
    whatIs:
      "Gomas de Glutationa (1000 mg) com Colagénio (100 mg), sabor maçã. A glutationa é um antioxidante natural do corpo, muito usado para cuidar do tom e do brilho da pele.",
    whatDoes: [
      "Ajuda a uniformizar o tom da pele",
      "Ajuda a atenuar manchas escuras",
      "Deixa a pele mais luminosa e radiante",
      "Tem ação antioxidante",
    ],
    contains: "60 gomas · sabor maçã",
  },
  {
    id: "colageno",
    name: "Colágeno em Gomas",
    badge: "Cabelo e unhas",
    price: 15000,
    images: ["img/colageno-2.jpg", "img/colageno-1.jpg"],
    tagline: "Cuida de ti de dentro para fora.",
    whatIs:
      "Gomas de Colagénio marinho com Glutationa e vitaminas, sabor maracujá. O colagénio é uma proteína natural do corpo que dá firmeza e elasticidade à pele e sustenta cabelos, unhas e ossos.",
    whatDoes: [
      "Hidrata e ilumina a pele",
      "Ajuda no crescimento do cabelo",
      "Fortalece as unhas e os ossos",
      "Ajuda a manter a pele firme e elástica",
    ],
    contains: "60 gomas · sabor maracujá",
  },
  {
    id: "cha-detox",
    name: "Chá de Detox",
    badge: "Seca barriga",
    price: 13000,
    images: ["img/cha-detox.jpg"],
    tagline: "Para gordura localizada e secar a barriga.",
    whatIs:
      "O 28 Days Detox Flat Tummy Tea é um chá de ervas em saquetas, para tomar durante 28 dias. Tem um sabor agradável e é fácil de incluir no dia a dia.",
    whatDoes: [
      "Ajuda a reduzir a gordura localizada",
      "Seca a barriga e alivia o inchaço",
      "Melhora a digestão",
      "Ajuda o corpo a desintoxicar",
    ],
    contains: "28 saquetas de chá",
  },
  {
    id: "capsulas-detox",
    name: "Cápsulas de Detox",
    badge: "Seca barriga",
    price: 14500,
    images: ["img/capsulas-detox.jpg"],
    tagline: "Para gordura localizada e secar a barriga.",
    whatIs:
      "As 28 Days Detox Flat Tummy Capsules são um suplemento natural em cápsulas, para mulheres e homens. São práticas para quem prefere não tomar chá.",
    whatDoes: [
      "Ajuda a reduzir a gordura localizada",
      "Ajuda a secar a barriga",
      "Ajuda a controlar o apetite",
      "Apoia a perda de peso natural",
    ],
    contains: "60 cápsulas",
  },
];

// ===== Utilitários =====
const formatKz = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const formatDate = (iso) => iso.split("-").reverse().join("/");
const escapeHTML = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function openWhatsApp(text) {
  const url = waLink(text);
  const win = window.open(url, "_blank");
  if (!win) window.location.href = url; // fallback se o popup for bloqueado
}

// ===== Render dos produtos =====
const grid = document.getElementById("product-grid");

grid.innerHTML = PRODUCTS.map((p) => {
  const [n, unit] = formatKz(p.price).split(" ");
  const thumbs =
    p.images.length > 1
      ? `<div class="thumbs">${p.images
          .map(
            (src, i) =>
              `<button type="button" class="${i === 0 ? "active" : ""}" data-src="${src}" aria-label="Ver imagem ${i + 1}"><img src="${src}" alt=""></button>`
          )
          .join("")}</div>`
      : "";
  return `
    <article class="card" data-id="${p.id}">
      <div class="card-media">
        <img src="${p.images[0]}" alt="${escapeHTML(p.name)}" loading="lazy">
        <span class="badge">${escapeHTML(p.badge)}</span>
        ${thumbs}
      </div>
      <div class="card-body">
        <h3>${escapeHTML(p.name)}</h3>
        <p class="tagline">${escapeHTML(p.tagline)}</p>
        <div class="more" id="more-${p.id}">
          <div class="more-inner">
            <div class="info">
              <h4>O que é</h4>
              <p>${escapeHTML(p.whatIs)}</p>
            </div>
            <div class="info">
              <h4>O que faz</h4>
              <ul class="benefits">${p.whatDoes.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}</ul>
            </div>
            <p class="contains">📦 ${escapeHTML(p.contains)}</p>
          </div>
        </div>
        <button type="button" class="more-toggle" aria-expanded="false" aria-controls="more-${p.id}">
          <span>Ver mais</span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="card-foot">
          <span class="price">${n}<small>${unit}</small></span>
          <button type="button" class="btn btn-wa" data-order="${p.id}">Encomendar</button>
        </div>
      </div>
    </article>`;
}).join("");

// Galeria (miniaturas)
grid.addEventListener("click", (e) => {
  const thumb = e.target.closest(".thumbs button");
  if (thumb) {
    const media = thumb.closest(".card-media");
    media.querySelector(":scope > img").src = thumb.dataset.src;
    media.querySelectorAll(".thumbs button").forEach((b) => b.classList.toggle("active", b === thumb));
    return;
  }
  const toggle = e.target.closest(".more-toggle");
  if (toggle) {
    const card = toggle.closest(".card");
    const open = card.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.querySelector("span").textContent = open ? "Ver menos" : "Ver mais";
    return;
  }
  const orderBtn = e.target.closest("[data-order]");
  if (orderBtn) openModal(orderBtn.dataset.order);
});

// ===== Modal de encomenda =====
const modal = document.getElementById("order-modal");
const form = document.getElementById("order-form");
const fProduct = document.getElementById("f-product");
const fPrice = document.getElementById("f-price");
const fName = document.getElementById("f-name");
const fDate = document.getElementById("f-date");
const fAddress = document.getElementById("f-address");
const addressField = document.getElementById("address-field");
const dateLabel = document.getElementById("date-label");
const modalTotal = document.getElementById("modal-total");
let current = null;

const getMethod = () => form.querySelector('input[name="method"]:checked').value;
function syncMethod() {
  const delivery = getMethod() === "domicilio";
  addressField.hidden = !delivery;
  dateLabel.textContent = delivery ? "Data de entrega *" : "Data para ir buscar *";
  if (current) {
    modalTotal.textContent = delivery
      ? `+ entrega: total ${formatKz(current.price + FEE_MIN)} a ${formatKz(current.price + FEE_MAX)}`
      : "Sem taxa de entrega";
  }
  if (!delivery) setInvalid(fAddress, false);
}
form.querySelectorAll('input[name="method"]').forEach((r) => r.addEventListener("change", syncMethod));
let lastFocus = null;

function openModal(id) {
  current = PRODUCTS.find((p) => p.id === id);
  if (!current) return;
  lastFocus = document.activeElement;

  document.getElementById("modal-img").src = current.images[0];
  document.getElementById("modal-img").alt = current.name;
  document.getElementById("modal-title").textContent = current.name;
  document.getElementById("modal-price").textContent = formatKz(current.price);
  fProduct.value = current.name;
  fPrice.value = formatKz(current.price);
  fDate.min = todayISO();
  form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
  syncMethod();

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => fName.focus(), 50);
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

function setInvalid(input, invalid) {
  input.closest(".field").classList.toggle("invalid", invalid);
}
fName.addEventListener("input", () => setInvalid(fName, false));
fDate.addEventListener("input", () => setInvalid(fDate, false));
fAddress.addEventListener("input", () => setInvalid(fAddress, false));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = fName.value.trim();
  const date = fDate.value;
  const address = fAddress.value.trim();
  const delivery = getMethod() === "domicilio";
  const nameBad = name.length < 2;
  const addressBad = delivery && address.length < 3;
  const dateBad = !date || date < todayISO();
  setInvalid(fName, nameBad);
  setInvalid(fAddress, addressBad);
  setInvalid(fDate, dateBad);
  if (nameBad) return fName.focus();
  if (addressBad) return fAddress.focus();
  if (dateBad) return fDate.focus();

  const lines = [
    `Olá! Gostaria de fazer uma encomenda 🛍️`,
    ``,
    `*Produto:* ${current.name}`,
    `*Preço:* ${formatKz(current.price)}`,
    `*Nome:* ${name}`,
    `*Receber:* ${delivery ? "Entrega ao domicílio" : "Vou buscar"}`,
  ];
  if (delivery) {
    lines.push(`*Endereço:* ${address}`);
    lines.push(`*Taxa de entrega:* ${formatKz(FEE_MIN)} a ${formatKz(FEE_MAX)} (conforme a localidade)`);
    lines.push(`*Total estimado:* ${formatKz(current.price + FEE_MIN)} a ${formatKz(current.price + FEE_MAX)}`);
  }
  lines.push(`*${delivery ? "Data de entrega" : "Data para ir buscar"}:* ${formatDate(date)}`);

  openWhatsApp(lines.join("\n"));
  form.reset();
  closeModal();
});

// ===== Botões gerais de WhatsApp =====
document.querySelectorAll("[data-whatsapp-general]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsApp("Olá! Vim pelo site da Vickluz Comércio e gostaria de mais informações.");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
