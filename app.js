// ==========================================
// TU NÚMERO DE WHATSAPP CONFIGURADO
// ==========================================
const WHATSAPP_NUMBER = "51914854747";

// ==========================================
// CATÁLOGO COMPLETO CON PRECIOS EN SOLES (S/)
// ==========================================
const products = [
  { id: 1, name: "Pantalón Baggy Tribal Negro", cat: "baggy", price: 41.77, oldPrice: 69.90, tag: "1RA SEM -40%", sold: "1.8k vendidos", localImg: "img/p1.jpg", fallbackImg: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80" },
  { id: 2, name: "Pantalón Baggy Bordado Espalda", cat: "baggy", price: 106.81, oldPrice: 155.00, tag: "1RA SEM -31%", sold: "920 vendidos", localImg: "img/p2.jpg", fallbackImg: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80" },
  { id: 3, name: "Conjunto Street 'Chicago' Rojo & Negro", cat: "conjuntos", price: 57.76, oldPrice: 89.90, tag: "1RA SEM -36%", sold: "1.9k vendidos", localImg: "img/p3.jpg", fallbackImg: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80" },
  { id: 4, name: "Polo Manga Larga Layered Bicolor", cat: "conjuntos", price: 44.63, oldPrice: 74.00, tag: "1RA SEM -40%", sold: "1.6k vendidos", localImg: "img/p4.jpg", fallbackImg: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=500&q=80" },
  { id: 5, name: "Conjunto Camisa & Short Celeste Street", cat: "conjuntos", price: 27.90, oldPrice: 49.00, tag: "1RA SEM -43%", sold: "2.5k vendidos", localImg: "img/p5.jpg", fallbackImg: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
  { id: 6, name: "Casaca Capucha Gris Combinada", cat: "casacas", price: 71.97, oldPrice: 115.00, tag: "1RA SEM -37%", sold: "1.1k vendidos", localImg: "img/p6.jpg", fallbackImg: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80" },
  { id: 7, name: "Jeans Baggy Dragón Rojo Vintage", cat: "baggy", price: 118.65, oldPrice: 175.00, tag: "1RA SEM -32%", sold: "890 vendidos", localImg: "img/p7.jpg", fallbackImg: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=500&q=80" },
  { id: 8, name: "Sudadera Zip Capucha Tribal Y2K", cat: "sudaderas", price: 54.02, oldPrice: 88.00, tag: "1RA SEM -39%", sold: "2.1k vendidos", localImg: "img/p8.jpg", fallbackImg: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=500&q=80" },
  { id: 9, name: "Sudadera Tipo Polo 'Los Angeles'", cat: "sudaderas", price: 52.09, oldPrice: 85.00, tag: "1RA SEM -39%", sold: "2.3k vendidos", localImg: "img/p9.jpg", fallbackImg: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80" },
  { id: 10, name: "Pantalón Casual Tribal Blanco/Negro", cat: "baggy", price: 36.57, oldPrice: 62.00, tag: "1RA SEM -41%", sold: "2.7k vendidos", localImg: "img/p10.jpg", fallbackImg: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80" },
  { id: 11, name: "Jogger Gris Estampado Floral Street", cat: "baggy", price: 30.58, oldPrice: 54.00, tag: "1RA SEM -43%", sold: "3.4k vendidos", localImg: "img/p11.jpg", fallbackImg: "https://images.unsplash.com/photo-1580906853149-f82f7601d205?auto=format&fit=crop&w=500&q=80" },
  { id: 12, name: "Sudadera con Capucha Gráfico Gótico", cat: "sudaderas", price: 58.56, oldPrice: 92.00, tag: "1RA SEM -36%", sold: "3.1k vendidos", localImg: "img/p12.jpg", fallbackImg: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80" },
  { id: 13, name: "Jeans Baggy Telaraña & Costuras", cat: "baggy", price: 161.07, oldPrice: 229.00, tag: "1RA SEM -30%", sold: "640 vendidos", localImg: "img/p13.jpg", fallbackImg: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80" },
  { id: 14, name: "Pantalón Estampado Cruz Street", cat: "baggy", price: 24.90, oldPrice: 45.00, tag: "1RA SEM -44%", sold: "2.9k vendidos", localImg: "img/p14.jpg", fallbackImg: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80" },
  { id: 15, name: "Sudadera Negra Cuello Blanco", cat: "sudaderas", price: 43.43, oldPrice: 72.00, tag: "1RA SEM -40%", sold: "2.1k vendidos", localImg: "img/p15.jpg", fallbackImg: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=500&q=80" },
  { id: 16, name: "Casaca Aesthetic Azul Marino & Crema", cat: "casacas", price: 59.70, oldPrice: 95.00, tag: "1RA SEM -37%", sold: "1.4k vendidos", localImg: "img/p16.jpg", fallbackImg: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80" },
  { id: 17, name: "Polo Manga Corta Deep Blue", cat: "conjuntos", price: 86.00, oldPrice: 120.00, tag: "1RA SEM -28%", sold: "780 vendidos", localImg: "img/p17.jpg", fallbackImg: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
  { id: 18, name: "Chaqueta Bomber Street Molton Earth", cat: "casacas", price: 374.05, oldPrice: 450.00, tag: "1RA SEM -17%", sold: "310 vendidos", localImg: "img/p18.jpg", fallbackImg: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80" },
  { id: 19, name: "Sudadera Collage Racing Red", cat: "sudaderas", price: 224.41, oldPrice: 280.00, tag: "1RA SEM -20%", sold: "520 vendidos", localImg: "img/p19.jpg", fallbackImg: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80" },
  { id: 20, name: "Top Básico Street Negro", cat: "conjuntos", price: 59.82, oldPrice: 89.00, tag: "1RA SEM -33%", sold: "1.3k vendidos", localImg: "img/p20.jpg", fallbackImg: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=500&q=80" }
];

let cart = [];
let currentCategory = "all";
let toastTimer = null;

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

function showToast(text) {
  const toast = document.getElementById("toastBox");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

const appToggleBtn = document.getElementById("toggleAppModeBtn");
appToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("mobile-app-mode");
  const isApp = document.body.classList.contains("mobile-app-mode");
  appToggleBtn.classList.toggle("active", isApp);
  showToast(isApp ? "📱 Vista Aplicativo Móvil activada" : "💻 Vista Web activada");
});

document.getElementById("downloadAppBtn").addEventListener("click", () => {
  const content =
    "STREET DROP - APLICATIVO MÓVIL (PWA / WEB)\n" +
    "1. Abre index.html en tu navegador o celular.\n" +
    "2. Si publicas la carpeta en un hosting web (https://...), usa 'Agregar a la pantalla de inicio' para instalarla como app.\n" +
    "3. Si generas un archivo StreetDrop.apk con WebView, colócalo en la carpeta del proyecto.";
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Instrucciones-App-StreetDrop.txt";
  link.click();
  showToast("⬇️ Descarga iniciada");
});

function renderProducts() {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(p => {
    const matchCat = currentCategory === "all" || p.cat === currentCategory;
    const matchText = p.name.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  grid.innerHTML = filtered.map(p => `
    <article class="card">
      <div class="card-img">
        <span class="week-tag">${p.tag}</span>
        <img src="${p.localImg}" onerror="this.onerror=null;this.src='${p.fallbackImg}';" alt="${p.name}" />
        <span class="sold-tag">${p.sold}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${p.name}</div>
        <div class="price-row">
          <span class="price-now">S/ ${p.price.toFixed(2)}</span>
          <span class="price-old">S/ ${p.oldPrice.toFixed(2)}</span>
        </div>
        <select id="size-${p.id}">
          <option value="S">Talla: S</option>
          <option value="M" selected>Talla: M</option>
          <option value="L">Talla: L</option>
          <option value="XL">Talla: XL</option>
        </select>
        <button class="add-btn" onclick="addToCart(${p.id})">+ Agregar al carrito</button>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".cat-btn.active").classList.remove("active");
    btn.classList.add("active");
    currentCategory = btn.dataset.cat;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

function addToCart(id) {
  const item = products.find(p => p.id === id);
  const size = document.getElementById(`size-${id}`).value;
  const key = `${id}-${size}`;
  const existing = cart.find(c => c.key === key);

  if (existing) existing.qty++;
  else cart.push({ ...item, key, size, qty: 1 });

  updateCart();
  const newTotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  showToast(`✅ Agregado: ${item.name} (${size}) • Total: S/ ${newTotal.toFixed(2)}`);
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((acc, i) => acc + i.qty, 0);
  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = `S/ ${total.toFixed(2)}`;

  const liveText = document.getElementById("liveCartItemsText");
  const liveTotal = document.getElementById("liveCartTotalText");
  liveText.textContent = count === 0 ? "Carrito vacío (0 prendas)" : `Agregado al carrito: ${count} ${count === 1 ? "prenda" : "prendas"}`;
  liveTotal.textContent = `Total: S/ ${total.toFixed(2)}`;

  const list = document.getElementById("cartItems");
  if (cart.length === 0) {
    list.innerHTML = `<p style="color:#9ca3af;text-align:center;">Tu carrito está vacío. Agrega prendas con precio de 1ra semana.</p>`;
    return;
  }

  list.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div>
        <strong>${i.name}</strong> <span style="color:#a3e635;">[Talla ${i.size}]</span><br>
        <small>Cant: ${i.qty} x S/ ${i.price.toFixed(2)} = <b>S/ ${(i.qty * i.price).toFixed(2)}</b></small>
      </div>
      <button onclick="removeFromCart('${i.key}')" style="background:none;border:none;color:#ff5500;cursor:pointer;font-weight:bold;">Quitar</button>
    </div>
  `).join("");
}

function sendCartToWhatsApp() {
  if (cart.length === 0) {
    const msg = "Hola *StreetDrop* 🔥, vi su catálogo de la 1ra semana y quiero consultar disponibilidad.";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    return;
  }

  let message = "🔥 *NUEVO PEDIDO - STREETDROP (OFERTA 1RA SEMANA)* 🔥\n\n";
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    message += `${index + 1}. *${item.name}*\n   • Talla: ${item.size} | Cant: ${item.qty}\n   • Subtotal: S/ ${subtotal.toFixed(2)}\n\n`;
  });

  message += `💰 *TOTAL A PAGAR: S/ ${total.toFixed(2)}*\n⏳ *Promo aplicada:* Descuento 1ra Semana\n\n¿Me confirman stock y Yape/Plin para cerrar el pedido?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
}

document.getElementById("openCartBtn").onclick = () => document.getElementById("cartDrawer").classList.add("open");
document.getElementById("liveOpenCartBtn").onclick = () => document.getElementById("cartDrawer").classList.add("open");
document.getElementById("closeCartBtn").onclick = () => document.getElementById("cartDrawer").classList.remove("open");
document.getElementById("whatsappCartBtn").onclick = sendCartToWhatsApp;

const botWindow = document.getElementById("botWindow");
const botMessages = document.getElementById("botMessages");

document.getElementById("toggleBotBtn").onclick = () => botWindow.classList.toggle("open");
document.getElementById("closeBotBtn").onclick = () => botWindow.classList.remove("open");

function getBotReply(text) {
  const q = text.toLowerCase();
  if (q.includes("talla") || q.includes("medida")) return "📏 Todas nuestras prendas son corte <b>Oversize / Baggy</b> en tallas S, M, L y XL.";
  if (q.includes("semana") || q.includes("oferta") || q.includes("promo") || q.includes("precio")) return "⏳ Estos precios en soles son <b>exclusivos solo por la 1ra semana</b> de lanzamiento.";
  if (q.includes("envio") || q.includes("envío") || q.includes("delivery")) return "🚚 Hacemos envíos a todo el Perú. ¡Gratis si llevas 2 o más prendas!";
  if (q.includes("outfit") || q.includes("recomienda")) return "🔥 Outfit top: <b>Sudadera Zip Tribal Y2K (S/ 54.02) + Pantalón Baggy Tribal Negro (S/ 41.77)</b>.";
  return "🤖 Puedo ayudarte con <b>tallas, la oferta de la 1ra semana, envíos o outfits</b>.";
}

function appendMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.innerHTML = text;
  botMessages.appendChild(div);
  botMessages.scrollTop = botMessages.scrollHeight;
}

function sendQuickReply(text) {
  appendMessage(text, "user");
  setTimeout(() => appendMessage(getBotReply(text), "bot"), 350);
}

document.getElementById("botForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("botText");
  const text = input.value.trim();
  if (!text) return;
  appendMessage(text, "user");
  input.value = "";
  setTimeout(() => appendMessage(getBotReply(text), "bot"), 350);
});

let seconds = 6 * 86400 + 23 * 3600 + 59 * 60 + 59;
setInterval(() => {
  if (seconds > 0) seconds--;
  const d = String(Math.floor(seconds / 86400)).padStart(2, "0");
  const h = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  document.getElementById("countdown").textContent = `${d}d ${h}:${m}:${s}`;
}, 1000);

renderProducts();
updateCart();