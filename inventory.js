// ===== Datos del inventario =====
// status: null (normal) | "low" | "out"
const ITEMS = [
  { cat: "Cable Tray", name: '1" unistrut straps',                    qty: 800,  unit: "EA", restock: "2026-07-08" },
  { cat: "Cable Tray", name: '1/4" Cone Nuts',                        qty: 122,  unit: "EA" },
  { cat: "Cable Tray", name: '18" Straight Cable Trays',              qty: 63,   unit: "EA" },
  { cat: "Cable Tray", name: '18" T-Fittings (P308405)',             qty: 10,   unit: "EA" },
  { cat: "Cable Tray", name: '2" Unistrut Straps',                    qty: 184,  unit: "EA" },
  { cat: "Cable Tray", name: '24" 90° Fittings',                      qty: 10,   unit: "EA" },
  { cat: "Cable Tray", name: '3/4" connector',                        qty: 2100, unit: "EA" },
  { cat: "Cable Tray", name: '30" Straight Cable Trays',              qty: 560,  unit: "EA" },
  { cat: "Cable Tray", name: 'Cable Tray Clamps',                     qty: 128,  unit: "EA" },
  { cat: "Cable Tray", name: 'Long Cable Tray Connectors (P314128)',  qty: 30,   unit: "EA" },
  { cat: "Cable Tray", name: 'Short Cable Tray Connectors (P314136)', qty: 30,   unit: "EA" },
  { cat: "Coatings",   name: 'Touch-Up Paint – Custom Color',         qty: 3,    unit: "QT", status: "low" },
  { cat: "Coatings",   name: 'Touch-Up Paint – Galvalume',            qty: 4,    unit: "QT", status: "low" },
  { cat: "Conduit",    name: '1-1/4" Conduit Clamps',                 qty: 0,    unit: "EA", status: "out" },
  { cat: "Conduit",    name: '1" 1-Screw Connectors',                 qty: 160,  unit: "EA" },
  { cat: "Conduit",    name: '1" Conduit Clamps',                     qty: 60,   unit: "EA" },
  { cat: "Conduit",    name: '2" 2-Screw Connectors',                 qty: 40,   unit: "EA" },
  { cat: "Conduit",    name: '2" LB67 Conduit Bodies',                qty: 27,   unit: "EA" },
  { cat: "Conduit",    name: '2" Lock Rings',                         qty: 40,   unit: "EA" },
  { cat: "Conduit",    name: '2" Plastic Bushings',                   qty: 40,   unit: "EA" },
  { cat: "Conduit",    name: '2" Threaded Nipples',                   qty: 30,   unit: "EA" },
  { cat: "Conduit",    name: '3/4" 1-Screw Connectors',              qty: 2430, unit: "EA" },
  { cat: "Conduit",    name: '3/4" Conduit Clamps',                   qty: 60,   unit: "EA" },
  { cat: "Conduit",    name: '3/4" Set Screw Box Connectors',         qty: 50,   unit: "EA" },
  { cat: "Drainage",   name: '4" PVC Drain Pipe',                     qty: 85,   unit: "EA" },
  { cat: "Drainage",   name: 'Roof Drain Strainers',                  qty: 12,   unit: "EA" },
  { cat: "Electrical", name: '12 AWG THHN Wire',                      qty: 1500, unit: "FT" },
  { cat: "Electrical", name: 'Junction Boxes 4x4',                    qty: 44,   unit: "EA" },
  { cat: "Fasteners",  name: '1/2" Self-Tapping Screws',              qty: 3200, unit: "EA" },
  { cat: "Fasteners",  name: 'Anchor Bolts 3/8"',                     qty: 210,  unit: "EA" },
  { cat: "Hardware",   name: 'Hex Nuts 1/4"',                         qty: 5,    unit: "BOX", status: "low" },
  { cat: "Insulation", name: 'R-19 Batt Insulation',                  qty: 90,   unit: "ROLL" },
  { cat: "Roofing",    name: 'TPO Membrane 60 mil',                   qty: 8,    unit: "ROLL" },
  { cat: "Sealant",    name: 'Silicone Sealant Tubes',                qty: 0,    unit: "EA", status: "out" },
  { cat: "Trim",       name: 'Aluminum Edge Trim 10ft',              qty: 64,   unit: "EA" },
  { cat: "Wall Panels",name: 'Insulated Metal Panel 3"',              qty: 22,   unit: "EA" },
];

const CATEGORIES = ["Cable Tray", "Coatings", "Conduit", "Drainage", "Electrical",
  "Fasteners", "Hardware", "Insulation", "Roofing", "Sealant", "Trim", "Wall Panels"];

// ===== Estado =====
let activeCategory = "All";
let searchTerm = "";

// ===== Referencias del DOM =====
const chipsEl  = document.getElementById("chips");
const gridEl   = document.getElementById("grid");
const searchEl = document.getElementById("search");

// ===== Render de chips =====
function renderChips() {
  const cats = ["All", ...CATEGORIES];
  chipsEl.innerHTML = "";
  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "chip" + (cat === activeCategory ? " chip--active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderChips();
      renderCards();
    });
    chipsEl.appendChild(btn);
  });
}

// ===== Render de tarjetas =====
function renderCards() {
  const term = searchTerm.trim().toLowerCase();
  const visible = ITEMS.filter((item) => {
    const matchCat = activeCategory === "All" || item.cat === activeCategory;
    const matchSearch = !term || item.name.toLowerCase().includes(term)
                             || item.cat.toLowerCase().includes(term);
    return matchCat && matchSearch;
  });

  gridEl.innerHTML = "";

  if (visible.length === 0) {
    const empty = document.createElement("div");
    empty.className = "grid__empty";
    empty.textContent = "No items match your search.";
    gridEl.appendChild(empty);
    return;
  }

  visible.forEach((item) => gridEl.appendChild(buildCard(item)));
}

function buildCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  const cat = document.createElement("span");
  cat.className = "card__cat";
  cat.textContent = item.cat.toUpperCase();

  const name = document.createElement("h3");
  name.className = "card__name";
  name.textContent = item.name;

  const foot = document.createElement("div");
  foot.className = "card__foot";
  foot.innerHTML =
    `<span class="card__qty">${item.qty}</span>` +
    `<span class="card__unit">${item.unit}</span>`;

  card.append(cat, name, foot);

  if (item.status === "low") card.appendChild(badge("low", "Low"));
  else if (item.status === "out") card.appendChild(badge("out", "Out"));
  else if (item.restock) {
    const r = document.createElement("span");
    r.className = "card__restock";
    r.textContent = `Restocked: ${item.restock}`;
    card.appendChild(r);
  }

  return card;
}

function badge(type, label) {
  const b = document.createElement("span");
  b.className = `badge badge--${type}`;
  b.textContent = label;
  return b;
}

// ===== Buscador =====
searchEl.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCards();
});

// ===== Init =====
renderChips();
renderCards();

// ========================================================================
// ===== Facturas =====
// ========================================================================

const FACTURAS_KEY = "facturas";

// Usuario actual (tomado del nombre mostrado en la barra superior)
const currentUser =
  (document.querySelector(".topbar__user")?.textContent || "").trim() || "Usuario";

// Referencias del DOM
const facturasBtn      = document.getElementById("facturasBtn");
const facturasModal    = document.getElementById("facturasModal");
const closeFacturas    = document.getElementById("closeFacturas");
const facturasListEl   = document.getElementById("facturasList");
const addFacturaBtn    = document.getElementById("addFacturaBtn");
const addFacturaModal  = document.getElementById("addFacturaModal");
const closeAddFactura  = document.getElementById("closeAddFactura");
const cancelFactura    = document.getElementById("cancelFactura");
const facturaForm      = document.getElementById("facturaForm");
const facturaFoto      = document.getElementById("facturaFoto");
const facturaPreview   = document.getElementById("facturaPreview");
const facturaNumero    = document.getElementById("facturaNumero");
const facturaProveedor = document.getElementById("facturaProveedor");
const facturaMonto     = document.getElementById("facturaMonto");
const facturaSpecs     = document.getElementById("facturaSpecs");
const ocrBtn           = document.getElementById("ocrBtn");
const ocrStatus        = document.getElementById("ocrStatus");
const ocrTextField     = document.getElementById("ocrTextField");
const ocrText          = document.getElementById("ocrText");

// Persistencia en localStorage
function loadFacturas() {
  try { return JSON.parse(localStorage.getItem(FACTURAS_KEY)) || []; }
  catch { return []; }
}
function saveFacturas(list) {
  localStorage.setItem(FACTURAS_KEY, JSON.stringify(list));
}

// Formatea una fecha ISO a algo legible
function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("es-ES", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

// Convierte un archivo de imagen a base64 (data URL)
function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Render de la lista de facturas
function renderFacturas() {
  const facturas = loadFacturas();
  facturasListEl.innerHTML = "";

  if (facturas.length === 0) {
    const empty = document.createElement("div");
    empty.className = "facturas-empty";
    empty.textContent = "Aún no hay facturas. Pulsa “+ Subir factura” para agregar la primera.";
    facturasListEl.appendChild(empty);
    return;
  }

  facturas.forEach((f) => facturasListEl.appendChild(buildFacturaCard(f)));
}

function buildFacturaCard(f) {
  const card = document.createElement("article");
  card.className = "factura-card";

  const img = document.createElement("img");
  img.className = "factura-card__img";
  img.src = f.foto;
  img.alt = "Factura " + (f.numero || "");
  img.title = "Abrir imagen en una pestaña nueva";
  img.addEventListener("click", () => {
    const w = window.open();
    if (w) w.document.write('<img src="' + f.foto + '" style="max-width:100%">');
  });

  const body = document.createElement("div");
  body.className = "factura-card__body";

  const num = document.createElement("div");
  num.className = "factura-card__num";
  num.textContent = f.numero ? "Factura " + f.numero : "Factura sin número";
  body.appendChild(num);

  if (f.proveedor) {
    const prov = document.createElement("div");
    prov.className = "factura-card__row";
    prov.textContent = "Proveedor: " + f.proveedor;
    body.appendChild(prov);
  }
  if (f.monto) {
    const monto = document.createElement("div");
    monto.className = "factura-card__row";
    monto.textContent = "Monto: " + f.monto;
    body.appendChild(monto);
  }
  if (f.specs) {
    const specs = document.createElement("div");
    specs.className = "factura-card__specs";
    specs.textContent = f.specs;
    body.appendChild(specs);
  }

  const meta = document.createElement("div");
  meta.className = "factura-card__meta";
  const info = document.createElement("span");
  info.textContent = "Subida por " + f.uploader + " · " + formatDate(f.date);
  const del = document.createElement("button");
  del.className = "factura-card__del";
  del.textContent = "Eliminar";
  del.addEventListener("click", () => {
    if (!confirm("¿Eliminar esta factura?")) return;
    saveFacturas(loadFacturas().filter((x) => x.id !== f.id));
    renderFacturas();
  });
  meta.append(info, del);
  body.appendChild(meta);

  card.append(img, body);
  return card;
}

// Abrir / cerrar modales
function openModal(el)  { el.hidden = false; }
function closeModal(el) { el.hidden = true; }

facturasBtn.addEventListener("click", () => {
  renderFacturas();
  openModal(facturasModal);
});
closeFacturas.addEventListener("click", () => closeModal(facturasModal));
facturasModal.addEventListener("click", (e) => {
  if (e.target === facturasModal) closeModal(facturasModal);
});

addFacturaBtn.addEventListener("click", () => openModal(addFacturaModal));
closeAddFactura.addEventListener("click", () => closeModal(addFacturaModal));
cancelFactura.addEventListener("click", () => closeModal(addFacturaModal));
addFacturaModal.addEventListener("click", (e) => {
  if (e.target === addFacturaModal) closeModal(addFacturaModal);
});

// Vista previa de la foto seleccionada
facturaFoto.addEventListener("change", async () => {
  const file = facturaFoto.files[0];
  resetOcrUI();
  if (!file) { facturaPreview.hidden = true; ocrBtn.disabled = true; return; }
  facturaPreview.src = await fileToDataURL(file);
  facturaPreview.hidden = false;
  ocrBtn.disabled = false; // ya se puede leer el texto
});

// Restablece el estado del bloque de OCR
function resetOcrUI() {
  ocrStatus.hidden = true;
  ocrStatus.className = "ocr-status";
  ocrStatus.textContent = "";
  ocrTextField.hidden = true;
  ocrText.value = "";
}

// Intenta rellenar automáticamente algunos campos a partir del texto leído
function autofillFromText(text) {
  // Número de factura: busca patrones tipo "Factura: 12345", "Nº 12345", "Invoice #12345"
  if (!facturaNumero.value.trim()) {
    const num = text.match(/(?:factura|invoice|folio|n[°º.]?|no\.?|#)\s*[:#]?\s*([A-Z0-9\-]{3,})/i);
    if (num) facturaNumero.value = num[1];
  }
  // Monto: busca la cifra con símbolo de moneda más grande del documento
  if (!facturaMonto.value.trim()) {
    const montos = text.match(/[$€£]\s?\d[\d.,]*/g);
    if (montos && montos.length) {
      const mayor = montos.reduce((a, b) => {
        const val = (s) => parseFloat(s.replace(/[^\d.]/g, "")) || 0;
        return val(b) > val(a) ? b : a;
      });
      facturaMonto.value = mayor.replace(/\s/g, "");
    }
  }
  // Especificaciones: si están vacías, vuelca el texto completo como referencia
  if (!facturaSpecs.value.trim()) {
    facturaSpecs.value = text.trim();
  }
}

// Ejecutar OCR con Tesseract.js sobre la foto seleccionada
ocrBtn.addEventListener("click", async () => {
  const file = facturaFoto.files[0];
  if (!file) return;
  if (typeof Tesseract === "undefined") {
    ocrStatus.hidden = false;
    ocrStatus.className = "ocr-status ocr-status--error";
    ocrStatus.textContent = "No se pudo cargar el motor de OCR (revisa tu conexión a internet).";
    return;
  }

  ocrBtn.disabled = true;
  ocrStatus.hidden = false;
  ocrStatus.className = "ocr-status";
  ocrStatus.textContent = "Leyendo la factura... 0%";

  try {
    const { data } = await Tesseract.recognize(file, "spa+eng", {
      logger: (m) => {
        if (m.status === "recognizing text") {
          ocrStatus.textContent = "Leyendo la factura... " + Math.round(m.progress * 100) + "%";
        }
      },
    });

    const texto = (data.text || "").trim();
    ocrText.value = texto;
    ocrTextField.hidden = false;

    if (texto) {
      autofillFromText(texto);
      ocrStatus.className = "ocr-status ocr-status--done";
      ocrStatus.textContent = "Texto leído. Revisa y corrige los campos antes de guardar.";
    } else {
      ocrStatus.className = "ocr-status ocr-status--error";
      ocrStatus.textContent = "No se detectó texto legible. Prueba con una foto más nítida.";
    }
  } catch (err) {
    ocrStatus.className = "ocr-status ocr-status--error";
    ocrStatus.textContent = "Ocurrió un error al leer la imagen. Inténtalo de nuevo.";
  } finally {
    ocrBtn.disabled = false;
  }
});

// Guardar factura
facturaForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const file = facturaFoto.files[0];
  if (!file) { alert("Debes seleccionar la foto de la factura."); return; }

  const foto = await fileToDataURL(file);
  const nueva = {
    id: Date.now().toString(),
    foto,
    numero:    facturaNumero.value.trim(),
    proveedor: facturaProveedor.value.trim(),
    monto:     facturaMonto.value.trim(),
    specs:     facturaSpecs.value.trim(),
    uploader:  currentUser,
    date:      new Date().toISOString(),
  };

  const list = loadFacturas();
  list.unshift(nueva);
  saveFacturas(list);

  facturaForm.reset();
  facturaPreview.hidden = true;
  resetOcrUI();
  ocrBtn.disabled = true;
  closeModal(addFacturaModal);
  renderFacturas();
});
