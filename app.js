/* ==========================================================================
   BIES — Atelier de Moda | app.js v0.1.0
   100 % independiente · Prefijos bies_* en localStorage · SHA-256 offline/HTTPS
   ========================================================================== */

(() => {
  'use strict';

  const APP_VERSION = 'v0.1.0';
  const STORAGE_KEY = 'bies_atelier_data_v1';
  const THEME_KEY = 'bies_theme';
  const AUTH_LOCAL_KEY = 'bies_auth_remember';
  const AUTH_SESSION_KEY = 'bies_auth_session';
  const ADMIN_SESSION_KEY = 'bies_admin_session';

  // Huellas SHA-256 (sin claves en texto plano)
  const ACCESS_HASH_SHA256 = 'c1c07e63735d5334cad96a514ab5ba980b9ed0d8ef19be0e47f3addd68165492';
  const ADMIN_HASH_SHA256 = '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9';

  const MAX_STORAGE_BYTES = 4.5 * 1024 * 1024;
  const MAX_FOTOS_ENCARGO = 3;

  /* ==================== ENCICLOPEDIA BASE (15 TEJIDOS REALES) ==================== */
  const ENCICLOPEDIA_TEJIDOS = [
    { id: 'enc_crepe', nombre: 'Crepé de seda', composicion: '100% Seda natural', textura: 'satin', colorHex: '#8c3b4a', colorNombre: 'Burdeos', aguja: 'Microtex 60/70', encogimiento: '3–5% (lavar en seco)', caida: 'Muy fluida y pesada', plancha: 'Baja con paño', ideal: 'Vestidos de invitada, novias al bies, blusas' },
    { id: 'enc_mikado', nombre: 'Mikado', composicion: 'Seda / Poliéster estructurado', textura: 'twill', colorHex: '#e6dccf', colorNombre: 'Marfil', aguja: 'Microtex 80', encogimiento: '1–2%', caida: 'Con cuerpo y volumen', plancha: 'Media sin vapor directo', ideal: 'Vestidos de novia, faldas arquitectónicas, chaquetas' },
    { id: 'enc_gasa', nombre: 'Gasa / Chiffon', composicion: '100% Seda o Poliéster fino', textura: 'linen', colorHex: '#d4a5a5', colorNombre: 'Rosa empolvado', aguja: 'Microtex 60', encogimiento: '2–4%', caida: 'Etérea y translúcida', plancha: 'Baja (vapor suave)', ideal: 'Capas, mangas fluidas, sobrefaldas, velos' },
    { id: 'enc_organza', nombre: 'Organza', composicion: 'Seda o Poliéster cristal', textura: 'linen', colorHex: '#cfd8dc', colorNombre: 'Perla', aguja: 'Microtex 60/70', encogimiento: '1–2%', caida: 'Rígida y translúcida', plancha: 'Baja con paño', ideal: 'Mangas abullonadas, volantes, lazos escultóricos' },
    { id: 'enc_tul', nombre: 'Tul sedoso', composicion: 'Poliamida / Seda', textura: 'lace', colorHex: '#e9dfd5', colorNombre: 'Champán', aguja: 'Universal 70 / Stretch', encogimiento: '0–1%', caida: 'Vaporosa', plancha: 'Vapor a distancia', ideal: 'Faldas de novia, bordados, bases de encaje' },
    { id: 'enc_saten', nombre: 'Raso / Satén duquesa', composicion: 'Seda / Acetato', textura: 'satin', colorHex: '#2f4858', colorNombre: 'Azul petróleo', aguja: 'Microtex 70/80', encogimiento: '2%', caida: 'Brillante con cuerpo', plancha: 'Por el revés, media', ideal: 'Corsés, vestidos de noche, forros de lujo' },
    { id: 'enc_lino', nombre: 'Lino lavado', composicion: '100% Lino europeo', textura: 'linen', colorHex: '#c8b89d', colorNombre: 'Arena natural', aguja: 'Universal 80/90', encogimiento: '5–8% (prelavar)', caida: 'Natural, arruga noble', plancha: 'Alta con vapor', ideal: 'Trajes de verano, vestidos camiseros, pantalones' },
    { id: 'enc_popelin', nombre: 'Popelín de algodón', composicion: '100% Algodón peinado', textura: 'satin', colorHex: '#dce5ec', colorNombre: 'Celeste', aguja: 'Universal 70/80', encogimiento: '3–4% (prelavar)', caida: 'Crujiente y limpia', plancha: 'Alta con vapor', ideal: 'Camisas, vestidos camiseros, toiles de prueba' },
    { id: 'enc_guipur', nombre: 'Encaje / Guipur', composicion: 'Algodón / Poliéster', textura: 'lace', colorHex: '#efeae2', colorNombre: 'Crudo', aguja: 'Universal 70', encogimiento: '1–2%', caida: 'Media con relieve', plancha: 'Media por el revés', ideal: 'Cuerpos de novia, aplicaciones, mangas' },
    { id: 'enc_tweed', nombre: 'Tweed Chanel', composicion: 'Lana / Algodón / Fantasía', textura: 'tweed', colorHex: '#6c5b52', colorNombre: 'Tierra jaspeado', aguja: 'Universal 90', encogimiento: '2–3% (vaporizar)', caida: 'Estructurada (requiere forro)', plancha: 'Media con vapor', ideal: 'Chaquetas icónicas, faldas rectas, chalecos' },
    { id: 'enc_pano', nombre: 'Paño de lana', composicion: '80% Lana / 20% Cachemir', textura: 'twill', colorHex: '#4a433d', colorNombre: 'Taupe oscuro', aguja: 'Universal 90/100', encogimiento: '2% (vaporizar)', caida: 'Gruesa y cálida', plancha: 'Media con paño húmedo', ideal: 'Abrigos sastre, capas de invierno, blazers' },
    { id: 'enc_terciopelo', nombre: 'Terciopelo de seda', composicion: 'Viscosa / Seda', textura: 'satin', colorHex: '#234d3e', colorNombre: 'Verde esmeralda', aguja: 'Stretch / Microtex 70', encogimiento: '2% (en seco)', caida: 'Muy fluida y rica', plancha: 'Solo vapor por revés', ideal: 'Vestidos de invierno, chaquetas smoking, lazos' },
    { id: 'enc_punto', nombre: 'Punto roma / Jersey', composicion: 'Viscosa / Elastano', textura: 'knit', colorHex: '#2b2b2b', colorNombre: 'Carbón', aguja: 'Punta de bola / Stretch 80', encogimiento: '3–4%', caida: 'Elástica y adaptable', plancha: 'Media', ideal: 'Vestidos drapeados, tops, pantalones cómodos' },
    { id: 'enc_viscosa', nombre: 'Viscosa / Challis', composicion: '100% Viscosa', textura: 'linen', colorHex: '#b36a4c', colorNombre: 'Terracota', aguja: 'Microtex 70', encogimiento: '6–8% (prelavar)', caida: 'Muy fluida y fresca', plancha: 'Media por el revés', ideal: 'Vestidos vaporosos, monos, faldas al bies' },
    { id: 'enc_denim', nombre: 'Denim / Sarga algodón', composicion: '98% Algodón / 2% Elastano', textura: 'twill', colorHex: '#354f6b', colorNombre: 'Índigo', aguja: 'Jeans 90/100', encogimiento: '3–5% (prelavar)', caida: 'Firme y resistente', plancha: 'Alta con vapor', ideal: 'Pantalones, cazadoras, sobrecamisas, corsés' }
  ];

  const LOOK_FASES_PCT = {
    'Boceto': 20,
    'Patrón': 40,
    'Toile': 60,
    'Prototipo': 80,
    'Producción': 100
  };

  /* ==================== ESTADO GLOBAL ==================== */
  let state = null;
  let filtroEstadoEncargo = 'todos';
  let tempEncargoFotos = [];
  let tempLookFoto = '';
  let tempTelaFoto = '';
  let escMateriales = [];
  let pendingConfirmCb = null;

  const $ = (id) => document.getElementById(id);

  /* ==================== UTILIDADES ==================== */
  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtMoney(n) {
    const val = Number(n) || 0;
    return val.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  }

  function fmtNum(n, dec = 1) {
    const val = Number(n) || 0;
    return val.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function addDaysIso(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function fmtDateEs(iso) {
    if (!iso) return 'Sin fecha';
    const [y, m, d] = iso.split('-');
    return (y && m && d) ? `${d}/${m}/${y}` : iso;
  }

  function daysUntil(iso) {
    if (!iso) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(`${iso}T00:00:00`);
    return Math.round((target - now) / 86400000);
  }

  function showToast(msg, type = 'info') {
    const box = $('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = `toast ${type === 'ok' ? 'toast-ok' : type === 'error' ? 'toast-error' : ''}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function openModal(id) {
    const m = $(id);
    if (m) m.classList.remove('hidden');
  }

  function closeModal(id) {
    const m = $(id);
    if (m) m.classList.add('hidden');
  }

  function askConfirm(title, message, onOk) {
    $('confirm-title').textContent = title;
    $('confirm-message').textContent = message;
    pendingConfirmCb = onOk;
    openModal('modal-confirm');
  }

  /* ==================== SHA-256 (WebCrypto + respaldo puro JS para file://) ==================== */
  function sha256PureJs(ascii) {
    const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    ascii += '\x80';
    while ((ascii.length % 64) - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
      words[i >> 2] |= ascii.charCodeAt(i) << ((3 - (i % 4)) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  async function sha256Hex(text) {
    const utf8 = unescape(encodeURIComponent(text));
    if (window.crypto && window.crypto.subtle) {
      try {
        const buf = new TextEncoder().encode(text);
        const digest = await window.crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch (_) {
        return sha256PureJs(utf8);
      }
    }
    return sha256PureJs(utf8);
  }

  /* ==================== TEXTURAS SVG OFFLINE PARA TELAS ==================== */
  function buildFabricSwatchSvg(textura, colorHex) {
    const c = escapeHtml(colorHex || '#8c5a2b');
    const pid = `p_${Math.random().toString(36).slice(2, 8)}`;
    let pattern = '';
    if (textura === 'twill') {
      pattern = `<pattern id="${pid}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="12" height="12" fill="${c}"/>
        <line x1="0" y1="0" x2="0" y2="12" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>
        <line x1="6" y1="0" x2="6" y2="12" stroke="rgba(0,0,0,0.18)" stroke-width="2"/>
      </pattern>`;
    } else if (textura === 'linen') {
      pattern = `<pattern id="${pid}" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="${c}"/>
        <path d="M0 4H14 M0 11H14 M4 0V14 M11 0V14" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
        <path d="M0 7H14 M7 0V14" stroke="rgba(0,0,0,0.14)" stroke-width="1"/>
      </pattern>`;
    } else if (textura === 'lace') {
      pattern = `<pattern id="${pid}" width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="${c}"/>
        <circle cx="12" cy="12" r="8" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="6" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="1"/>
        <circle cx="24" cy="24" r="6" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="1"/>
        <circle cx="12" cy="12" r="2.2" fill="rgba(255,255,255,0.5)"/>
      </pattern>`;
    } else if (textura === 'tweed') {
      pattern = `<pattern id="${pid}" width="18" height="18" patternUnits="userSpaceOnUse">
        <rect width="18" height="18" fill="${c}"/>
        <rect x="0" y="0" width="9" height="4" fill="rgba(255,255,255,0.22)"/>
        <rect x="9" y="9" width="9" height="4" fill="rgba(255,255,255,0.22)"/>
        <rect x="4" y="4" width="4" height="9" fill="rgba(0,0,0,0.22)"/>
        <rect x="13" y="0" width="3" height="9" fill="rgba(0,0,0,0.18)"/>
      </pattern>`;
    } else if (textura === 'knit') {
      pattern = `<pattern id="${pid}" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="${c}"/>
        <path d="M2 2 L6 8 L10 2" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.6"/>
        <path d="M2 8 L6 12 L10 8" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="1.4"/>
      </pattern>`;
    } else {
      // satin / lisa con brillo diagonal
      pattern = `<linearGradient id="${pid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c}"/>
        <stop offset="48%" stop-color="${c}" stop-opacity="0.82"/>
        <stop offset="60%" stop-color="#ffffff" stop-opacity="0.32"/>
        <stop offset="72%" stop-color="${c}" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="${c}"/>
      </linearGradient>`;
    }
    const fillAttr = textura === 'satin' ? `url(#${pid})` : `url(#${pid})`;
    return `<svg viewBox="0 0 300 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>${pattern}</defs>
      <rect width="300" height="130" fill="${c}"/>
      <rect width="300" height="130" fill="${fillAttr}"/>
    </svg>`;
  }

  /* ==================== COMPRESIÓN DE IMÁGENES ==================== */
  function compressImage(file, maxSide = 1280, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            if (width >= height) {
              height = Math.round((height * maxSide) / width);
              width = maxSide;
            } else {
              width = Math.round((width * maxSide) / height);
              height = maxSide;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ==================== DATOS FICTICIOS INICIALES ==================== */
  function createDemoData() {
    const cli1 = uid('cli');
    const cli2 = uid('cli');
    const cli3 = uid('cli');
    return {
      version: APP_VERSION,
      config: {
        nombre: 'BIES',
        subtitulo: 'Atelier de Moda',
        contacto: '@bies.atelier · 600 000 000',
        tarifaHora: 22
      },
      clientas: [
        {
          id: cli1,
          nombre: 'Sofía Mendoza (Ejemplo)',
          telefono: '600 111 222',
          medidas: { pecho: 89, cintura: 67, cadera: 95, talleDel: 43, talleEsp: 41, espalda: 37, brazo: 59, largo: 148, tacon: 8 },
          notas: 'Prefiere caída fluida y escote en la espalda. Boda de tarde.'
        },
        {
          id: cli2,
          nombre: 'Lucía Paredes (Ejemplo)',
          telefono: '600 333 444',
          medidas: { pecho: 94, cintura: 73, cadera: 101, talleDel: 44, talleEsp: 42, espalda: 38.5, brazo: 60, largo: 152, tacon: 6 },
          notas: 'Novia civil. Le encantan las telas naturales y líneas minimalistas.'
        },
        {
          id: cli3,
          nombre: 'Carmen Morales (Ejemplo)',
          telefono: '600 555 666',
          medidas: { pecho: 98, cintura: 78, cadera: 105, talleDel: 45, talleEsp: 43, espalda: 39, brazo: 58, largo: 112, tacon: 7 },
          notas: 'Madrina. Prefiere manga francesa y tejido con cuerpo.'
        }
      ],
      encargos: [
        {
          id: uid('enc'),
          clientaId: cli1,
          tipo: 'Invitada',
          prenda: 'Vestido largo al bies en crepé de seda burdeos',
          estado: '1ª Prueba',
          fechaPrueba: addDaysIso(3),
          fechaEvento: addDaysIso(24),
          precio: 420,
          senal: 180,
          notas: '1ª prueba: revisar caída del bies tras 24h colgado y marcar bajo con tacón de 8 cm.',
          fotos: []
        },
        {
          id: uid('enc'),
          clientaId: cli2,
          tipo: 'Novia',
          prenda: 'Conjunto dos piezas novia en mikado marfil',
          estado: 'Corte',
          fechaPrueba: addDaysIso(6),
          fechaEvento: addDaysIso(48),
          precio: 1350,
          senal: 500,
          notas: 'Toile aprobada. Cortar en mikado con entretela suave en cintura.',
          fotos: []
        },
        {
          id: uid('enc'),
          clientaId: cli3,
          tipo: 'Arreglo',
          prenda: 'Entalle blazer tweed y ajuste de mangas',
          estado: 'Listo',
          fechaPrueba: addDaysIso(1),
          fechaEvento: addDaysIso(5),
          precio: 65,
          senal: 30,
          notas: 'Mangas acortadas 2 cm conservando ojalera.',
          fotos: []
        }
      ],
      looks: [
        {
          id: uid('look'),
          nombre: 'Look 01 — Silueta Mediterránea',
          coleccion: 'Primavera / Verano 2027',
          fase: 'Prototipo',
          tela: 'Lino lavado arena + botones de nácar',
          paleta: ['#e8dfd5', '#c8b89d', '#b87d4b', '#3a2e28'],
          notas: 'Vestido camisero amplio con cinturón trenzado y pespuntes a contraste.',
          foto: ''
        },
        {
          id: uid('look'),
          nombre: 'Look 02 — Noche al Bies',
          coleccion: 'Primavera / Verano 2027',
          fase: 'Toile',
          tela: 'Crepé de seda burdeos + forro habotai',
          paleta: ['#8c3b4a', '#d4a373', '#f2ece3', '#1c1917'],
          notas: 'Espalda drapeada tipo cascada y tirante espagueti.',
          foto: ''
        }
      ],
      telas: [
        {
          id: uid('tel'),
          nombre: 'Crepé de seda italiano',
          composicion: '100% Seda natural',
          colorHex: '#8c3b4a',
          colorNombre: 'Burdeos',
          textura: 'satin',
          ancho: 140,
          stock: 4.5,
          minimo: 2,
          precio: 34.5,
          proveedor: 'Tejidos Ribes & Casals',
          notas: 'Aguja Microtex 60/70. Lavar en seco. Caída espectacular al bies.',
          foto: ''
        },
        {
          id: uid('tel'),
          nombre: 'Mikado de novia',
          composicion: '60% Seda / 40% Poliéster',
          colorHex: '#ebe3d5',
          colorNombre: 'Marfil',
          textura: 'twill',
          ancho: 150,
          stock: 1.5,
          minimo: 3,
          precio: 42,
          proveedor: 'Sedas del Sur',
          notas: 'Stock bajo: reponer antes del próximo corte de novia.',
          foto: ''
        },
        {
          id: uid('tel'),
          nombre: 'Lino lavado europeo',
          composicion: '100% Lino',
          colorHex: '#c8b89d',
          colorNombre: 'Arena',
          textura: 'linen',
          ancho: 150,
          stock: 6,
          minimo: 2,
          precio: 16.9,
          proveedor: 'Tejidos Ribes & Casals',
          notas: 'Prelavado en taller (encogió un 6%).',
          foto: ''
        }
      ],
      proveedores: [
        {
          id: uid('prov'),
          nombre: 'Tejidos Ribes & Casals',
          especialidad: 'Sedas, linos, moda y ceremonia',
          telefono: '954 000 111',
          maps: 'https://maps.google.com/?q=Ribes+y+Casals',
          notas: 'Descuento profesional presentando alta de taller.'
        },
        {
          id: uid('prov'),
          nombre: 'Mercería La Aguja de Oro',
          especialidad: 'Cremalleras invisibles, entretelas, botones forrados',
          telefono: '954 000 222',
          maps: 'Calle Sierpes, Centro',
          notas: 'Forran botones en 24 horas.'
        }
      ],
      escandallos: [
        {
          id: uid('esc'),
          fecha: todayIso(),
          nombre: 'Vestido invitada crepé burdeos',
          clienta: 'Sofía Mendoza (Ejemplo)',
          materiales: [
            { nombre: 'Crepé de seda italiano', cant: 3, precio: 34.5 },
            { nombre: 'Forro seda + cremallera invisible', cant: 1, precio: 26 }
          ],
          horasPat: 2,
          horasConf: 6,
          tarifa: 22,
          extras: 14,
          margen: 35,
          iva: 21,
          coste: 319.5,
          base: 431.33,
          pvp: 521.9
        }
      ]
    };
  }

  /* ==================== PERSISTENCIA Y MEDIDOR ==================== */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.config) return parsed;
      }
    } catch (_) {}
    const demo = createDemoData();
    saveState(demo);
    return demo;
  }

  function saveState(next = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      updateStorageMeter();
      return true;
    } catch (_) {
      showToast('Memoria del móvil llena. Haz copia .json y borra fotos antiguas.', 'error');
      return false;
    }
  }

  function updateStorageMeter() {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const bytes = new Blob([raw]).size;
    const pct = Math.min(100, Math.round((bytes / MAX_STORAGE_BYTES) * 100));
    const kb = Math.round(bytes / 1024);
    const txt = $('storage-usage-text');
    const bar = $('storage-usage-bar');
    if (txt) txt.textContent = `${pct} % (${kb} KB)`;
    if (bar) bar.style.width = `${Math.max(2, pct)}%`;
  }

  /* ==================== TEMA Y MARCA BLANCA ==================== */
  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    const btn = $('btn-theme');
    if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
  }

  function applyBrand() {
    const cfg = state.config || {};
    const name = cfg.nombre || 'BIES';
    const sub = cfg.subtitulo || 'Atelier de Moda';
    if ($('brand-title')) $('brand-title').textContent = name;
    if ($('brand-subtitle')) $('brand-subtitle').textContent = sub;
    if ($('auth-brand-title')) $('auth-brand-title').textContent = name;
    document.title = `${name} — ${sub}`;
  }

  /* ==================== AUTENTICACIÓN (PUERTA DE ACCESO) ==================== */
  function isUnlocked() {
    return localStorage.getItem(AUTH_LOCAL_KEY) === '1' || sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
  }

  function showAppOrGate() {
    const ok = isUnlocked();
    $('auth-gate').classList.toggle('hidden', ok);
    $('app-shell').classList.toggle('hidden', !ok);
  }

  /* ==================== NAVEGACIÓN ==================== */
  function switchTab(tab) {
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchSubtab(btn) {
    const parent = btn.closest('.tab-panel');
    if (!parent) return;
    const target = btn.dataset.subtab;
    parent.querySelectorAll('.subtab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    parent.querySelectorAll('.subtab-panel').forEach((p) => p.classList.toggle('active', p.id === target));
  }

  /* ==================== RENDER: RESUMEN ==================== */
  function getClientaById(id) {
    return state.clientas.find((c) => c.id === id) || null;
  }

  function renderResumen() {
    const hoyStr = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    $('resumen-fecha').textContent = hoyStr.charAt(0).toUpperCase() + hoyStr.slice(1);

    const activos = state.encargos.filter((e) => e.estado !== 'Entregado');
    const pruebas7d = activos.filter((e) => {
      const d = daysUntil(e.fechaPrueba);
      return d !== null && d >= 0 && d <= 7;
    });
    const saldoPend = activos.reduce((acc, e) => acc + Math.max(0, (Number(e.precio) || 0) - (Number(e.senal) || 0)), 0);
    const bajoStock = state.telas.filter((t) => (Number(t.stock) || 0) <= (Number(t.minimo) || 0));

    $('kpi-activos').textContent = activos.length;
    $('kpi-pruebas').textContent = pruebas7d.length;
    $('kpi-saldo').textContent = fmtMoney(saldoPend);
    $('kpi-stock').textContent = bajoStock.length;

    // Próximas citas
    const proximos = [...activos]
      .sort((a, b) => (a.fechaPrueba || a.fechaEvento || '9999').localeCompare(b.fechaPrueba || b.fechaEvento || '9999'))
      .slice(0, 4);

    $('resumen-agenda').innerHTML = proximos.length
      ? proximos.map((e) => {
          const cli = getClientaById(e.clientaId);
          const dP = daysUntil(e.fechaPrueba);
          const tagFecha = e.fechaPrueba ? `Prueba: ${fmtDateEs(e.fechaPrueba)}${dP !== null && dP <= 3 && dP >= 0 ? ' · ¡Pronto!' : ''}` : `Entrega: ${fmtDateEs(e.fechaEvento)}`;
          return `<div class="mini-item">
            <div class="mini-item-info">
              <strong>${escapeHtml(e.prenda)}</strong>
              <span>${escapeHtml(cli ? cli.nombre : 'Sin clienta')} · ${escapeHtml(tagFecha)}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-xs" data-open-encargo="${escapeHtml(e.id)}">${escapeHtml(e.estado)}</button>
          </div>`;
        }).join('')
      : `<div class="empty-state">No hay encargos activos todavía.</div>`;

    // Alertas Telateca
    $('resumen-telas').innerHTML = bajoStock.length
      ? bajoStock.map((t) => `<div class="mini-item">
          <div class="mini-item-info">
            <strong>${escapeHtml(t.nombre)} (${escapeHtml(t.colorNombre || 'Sin color')})</strong>
            <span>Stock actual: ${fmtNum(t.stock)} m (mínimo ${fmtNum(t.minimo)} m)</span>
          </div>
          <span class="badge badge-danger">Reponer</span>
        </div>`).join('')
      : `<div class="empty-state">Todo el stock de Telateca está por encima del mínimo ✅</div>`;
  }

  /* ==================== RENDER: ENCARGOS Y CLIENTAS ==================== */
  function badgeEstadoEncargo(estado) {
    if (estado === 'Listo' || estado === 'Entregado') return 'badge-ok';
    if (estado === '1ª Prueba' || estado === '2ª Prueba') return 'badge-warn';
    return 'badge-accent';
  }

  function renderEncargos() {
    const q = ($('search-encargos')?.value || '').trim().toLowerCase();
    const list = state.encargos.filter((e) => {
      if (filtroEstadoEncargo !== 'todos' && e.estado !== filtroEstadoEncargo) return false;
      if (q) {
        const cli = getClientaById(e.clientaId);
        const blob = `${e.prenda} ${e.tipo} ${e.notas} ${cli ? cli.nombre : ''}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });

    $('encargos-list').innerHTML = list.length
      ? list.map((e) => {
          const cli = getClientaById(e.clientaId);
          const saldo = Math.max(0, (Number(e.precio) || 0) - (Number(e.senal) || 0));
          return `<article class="card">
            <div class="row-between">
              <div>
                <strong>${escapeHtml(e.prenda)}</strong>
                <div class="helper-inline">${escapeHtml(cli ? cli.nombre : 'Sin clienta')} · ${escapeHtml(e.tipo)}</div>
              </div>
              <span class="badge ${badgeEstadoEncargo(e.estado)}">${escapeHtml(e.estado)}</span>
            </div>
            <div class="row-between helper-inline">
              <span>📅 Prueba: ${fmtDateEs(e.fechaPrueba)} · Evento: ${fmtDateEs(e.fechaEvento)}</span>
              <span class="num"><strong>Saldo: ${fmtMoney(saldo)}</strong></span>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-primary btn-xs" data-open-encargo="${escapeHtml(e.id)}">👁️ Ver ficha</button>
              <button type="button" class="btn btn-secondary btn-xs" data-edit-encargo="${escapeHtml(e.id)}">✏️ Editar</button>
              <button type="button" class="btn btn-ghost btn-xs" data-pdf-encargo="${escapeHtml(e.id)}">🖨️ PDF Clienta</button>
              <button type="button" class="btn btn-ghost btn-xs" data-wa-encargo="${escapeHtml(e.id)}">📲 WhatsApp</button>
            </div>
          </article>`;
        }).join('')
      : `<div class="empty-state">No hay encargos que coincidan con el filtro.</div>`;
  }

  function renderClientas() {
    const q = ($('search-clientas')?.value || '').trim().toLowerCase();
    const list = state.clientas.filter((c) => !q || `${c.nombre} ${c.telefono} ${c.notas}`.toLowerCase().includes(q));

    $('clientas-list').innerHTML = list.length
      ? list.map((c) => {
          const m = c.medidas || {};
          const pills = [
            m.pecho ? `Pecho ${m.pecho}` : '',
            m.cintura ? `Cintura ${m.cintura}` : '',
            m.cadera ? `Cadera ${m.cadera}` : '',
            m.talleDel ? `Talle D. ${m.talleDel}` : '',
            m.largo ? `Largo ${m.largo}` : '',
            m.tacon ? `Tacón ${m.tacon}` : ''
          ].filter(Boolean);
          return `<article class="card">
            <div class="row-between">
              <div>
                <strong>${escapeHtml(c.nombre)}</strong>
                <div class="helper-inline">${escapeHtml(c.telefono || 'Sin teléfono')}</div>
              </div>
              <div class="btn-row">
                <button type="button" class="btn btn-secondary btn-xs" data-edit-clienta="${escapeHtml(c.id)}">✏️ Medidas</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-clienta="${escapeHtml(c.id)}">🗑️</button>
              </div>
            </div>
            <div class="medidas-chips num">
              ${pills.length ? pills.map((p) => `<span class="medida-pill">${escapeHtml(p)} cm</span>`).join('') : '<span class="helper-inline">Sin medidas registradas</span>'}
            </div>
            ${c.notas ? `<p class="helper-note">${escapeHtml(c.notas)}</p>` : ''}
          </article>`;
        }).join('')
      : `<div class="empty-state">No hay clientas registradas. Pulsa <strong>+ Clienta</strong> para añadir la primera.</div>`;
  }

  /* ==================== DETALLE, WHATSAPP Y PDF ENCARGO ==================== */
  function openEncargoDetalle(id) {
    const e = state.encargos.find((x) => x.id === id);
    if (!e) return;
    const cli = getClientaById(e.clientaId);
    const saldo = Math.max(0, (Number(e.precio) || 0) - (Number(e.senal) || 0));
    $('det-enc-title').textContent = e.prenda;
    const fotosHtml = (e.fotos || []).length
      ? `<div class="photos-grid">${e.fotos.map((src) => `<div class="photo-thumb"><img src="${src}" alt="Prueba"></div>`).join('')}</div>`
      : '';
    $('det-enc-body').innerHTML = `
      <div class="row-between">
        <span class="badge ${badgeEstadoEncargo(e.estado)}">${escapeHtml(e.estado)}</span>
        <span class="badge">${escapeHtml(e.tipo)}</span>
      </div>
      <p style="margin:0"><strong>Clienta:</strong> ${escapeHtml(cli ? cli.nombre : 'Sin asignar')} ${cli?.telefono ? `(${escapeHtml(cli.telefono)})` : ''}</p>
      <p style="margin:0"><strong>Próxima prueba:</strong> ${fmtDateEs(e.fechaPrueba)} · <strong>Entrega / evento:</strong> ${fmtDateEs(e.fechaEvento)}</p>
      <div class="mini-item num">
        <div><span>Total</span><br><strong>${fmtMoney(e.precio)}</strong></div>
        <div><span>Señal</span><br><strong>${fmtMoney(e.senal)}</strong></div>
        <div><span>Pendiente</span><br><strong class="text-warn">${fmtMoney(saldo)}</strong></div>
      </div>
      ${e.notas ? `<p style="margin:0"><strong>Notas de prueba:</strong><br>${escapeHtml(e.notas)}</p>` : ''}
      ${fotosHtml}
      <div class="btn-row" style="margin-top:6px;">
        <button type="button" class="btn btn-primary btn-sm" data-pdf-encargo="${escapeHtml(e.id)}">🖨️ PDF Clienta</button>
        <button type="button" class="btn btn-secondary btn-sm" data-wa-encargo="${escapeHtml(e.id)}">📲 WhatsApp</button>
        <button type="button" class="btn btn-ghost btn-sm" data-edit-encargo="${escapeHtml(e.id)}">✏️ Editar</button>
        <button type="button" class="btn btn-danger btn-sm" data-del-encargo="${escapeHtml(e.id)}">🗑️</button>
      </div>
    `;
    openModal('modal-encargo-detalle');
  }

  function sendWhatsAppEncargo(id) {
    const e = state.encargos.find((x) => x.id === id);
    if (!e) return;
    const cli = getClientaById(e.clientaId);
    const saldo = Math.max(0, (Number(e.precio) || 0) - (Number(e.senal) || 0));
    const marca = state.config?.nombre || 'BIES';
    const msg = `Hola ${cli ? cli.nombre.split(' ')[0] : ''} ✨ Te escribo desde *${marca}* sobre tu encargo:\n` +
      `• Prenda: ${e.prenda}\n` +
      `• Estado: ${e.estado}\n` +
      (e.fechaPrueba ? `• Próxima prueba: ${fmtDateEs(e.fechaPrueba)}\n` : '') +
      (e.fechaEvento ? `• Fecha prevista: ${fmtDateEs(e.fechaEvento)}\n` : '') +
      `• Total: ${fmtMoney(e.precio)} | Señal: ${fmtMoney(e.senal)} | Pendiente: ${fmtMoney(saldo)}`;
    const tel = (cli?.telefono || '').replace(/[^\d]/g, '');
    const url = tel ? `https://wa.me/34${tel}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function printEncargoPdf(id) {
    const e = state.encargos.find((x) => x.id === id);
    if (!e) return;
    const cli = getClientaById(e.clientaId);
    const saldo = Math.max(0, (Number(e.precio) || 0) - (Number(e.senal) || 0));
    const cfg = state.config || {};
    $('print-area').innerHTML = `
      <div class="print-doc">
        <div class="print-header">
          <div>
            <h1 class="print-brand">${escapeHtml(cfg.nombre || 'BIES')}</h1>
            <div>${escapeHtml(cfg.subtitulo || 'Atelier de Moda')}</div>
            <small>${escapeHtml(cfg.contacto || '')}</small>
          </div>
          <div style="text-align:right">
            <strong>FICHA DE ENCARGO</strong><br>
            <small>Fecha: ${fmtDateEs(todayIso())}</small>
          </div>
        </div>
        <p><strong>Clienta:</strong> ${escapeHtml(cli ? cli.nombre : '—')}</p>
        <p><strong>Prenda:</strong> ${escapeHtml(e.prenda)} (${escapeHtml(e.tipo)})</p>
        <table class="print-table">
          <thead><tr><th>Concepto</th><th>Detalle</th></tr></thead>
          <tbody>
            <tr><td>Fase actual</td><td>${escapeHtml(e.estado)}</td></tr>
            <tr><td>Próxima prueba</td><td>${fmtDateEs(e.fechaPrueba)}</td></tr>
            <tr><td>Fecha entrega / evento</td><td>${fmtDateEs(e.fechaEvento)}</td></tr>
            <tr><td>Importe total acordado</td><td class="num">${fmtMoney(e.precio)}</td></tr>
            <tr><td>Señal entregada</td><td class="num">${fmtMoney(e.senal)}</td></tr>
          </tbody>
        </table>
        <div class="print-total num">Saldo pendiente: ${fmtMoney(saldo)}</div>
        <p class="print-foot">Gracias por confiar en ${escapeHtml(cfg.nombre || 'BIES')}. Conserva esta ficha para tu próxima prueba.</p>
      </div>
    `;
    window.print();
  }

  /* ==================== RENDER: COLECCIÓN Y PATRONAJE ==================== */
  function renderLooks() {
    const sel = $('filtro-coleccion');
    const prev = sel.value || 'todas';
    const cols = [...new Set(state.looks.map((l) => l.coleccion).filter(Boolean))];
    sel.innerHTML = `<option value="todas">Todas las colecciones</option>` +
      cols.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    if ([...sel.options].some((o) => o.value === prev)) sel.value = prev;

    const filtro = sel.value;
    const list = state.looks.filter((l) => filtro === 'todas' || l.coleccion === filtro);
    $('looks-list').innerHTML = list.length
      ? list.map((l) => {
          const pct = LOOK_FASES_PCT[l.fase] || 20;
          const imgHtml = l.foto
            ? `<div class="swatch-box"><img src="${l.foto}" alt="${escapeHtml(l.nombre)}"></div>`
            : `<div class="swatch-box">${buildFabricSwatchSvg('linen', l.paleta?.[1] || '#c28e5c')}</div>`;
          return `<article class="card">
            ${imgHtml}
            <div class="row-between">
              <strong>${escapeHtml(l.nombre)}</strong>
              <span class="badge badge-accent">${escapeHtml(l.fase)} (${pct}%)</span>
            </div>
            <div class="helper-inline">${escapeHtml(l.coleccion)} · ${escapeHtml(l.tela || 'Tejido por definir')}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="row-between">
              <div class="palette-dots">
                ${(l.paleta || []).map((hex) => `<span class="palette-dot" style="background:${escapeHtml(hex)}" title="${escapeHtml(hex)}"></span>`).join('')}
              </div>
              <div class="btn-row">
                <button type="button" class="btn btn-secondary btn-xs" data-edit-look="${escapeHtml(l.id)}">✏️</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-look="${escapeHtml(l.id)}">🗑️</button>
              </div>
            </div>
            ${l.notas ? `<p class="helper-note">${escapeHtml(l.notas)}</p>` : ''}
          </article>`;
        }).join('')
      : `<div class="empty-state">No hay looks en esta colección. Pulsa <strong>+ Look</strong> para empezar.</div>`;
  }

  function calcFaldaCapa() {
    const cintura = Number($('pat-cintura').value) || 0;
    const largo = Number($('pat-largo').value) || 0;
    const tipo = $('pat-tipo-capa').value;
    let factor = 2 * Math.PI;
    let multTela = 4;
    if (tipo === 'half') { factor = Math.PI; multTela = 2; }
    if (tipo === 'quarter') { factor = Math.PI / 2; multTela = 1.1; }
    const radio = cintura > 0 ? Math.max(0, (cintura / factor) - 0.5) : 0;
    const radioTotal = radio + largo + 2;
    const metros = ((radioTotal * multTela) / 100) * 0.65;
    $('pat-capa-result').innerHTML = `
      <div class="calc-stat"><span>Radio cintura exacto</span><strong class="num">${fmtNum(radio, 1)} cm</strong></div>
      <div class="calc-stat"><span>Radio total (+2 cm bajo)</span><strong class="num">${fmtNum(radioTotal, 1)} cm</strong></div>
      <div class="calc-stat"><span>Metraje aprox. (150 cm)</span><strong class="num">${fmtNum(Math.max(1, metros), 2)} m</strong></div>
      <div class="calc-stat"><span>Consejo de taller</span><strong>Reposar 24 h colgada</strong></div>
    `;
  }

  function calcMetraje() {
    const base150 = {
      vestido_largo: 3.0, vestido_midi: 2.2, blazer: 2.1,
      pantalon: 2.0, camisa: 1.6, falda_recta: 1.1, abrigo: 2.8
    };
    const prenda = $('pat-prenda').value;
    const ancho = Number($('pat-ancho').value) || 150;
    const talla = $('pat-talla-est').value;
    let m = base150[prenda] || 2.0;
    if (ancho === 140) m *= 1.08;
    if (ancho === 110) m *= 1.35;
    if (talla === 'S') m *= 0.92;
    if (talla === 'XL') m *= 1.18;
    const mSeguro = m * 1.1;
    $('pat-metraje-result').innerHTML = `
      <div class="calc-stat"><span>Consumo estimado</span><strong class="num">${fmtNum(m, 2)} m</strong></div>
      <div class="calc-stat"><span>Con 10% holgura / encogimiento</span><strong class="num">${fmtNum(mSeguro, 2)} m</strong></div>
    `;
  }

  /* ==================== ESCANDALLO ==================== */
  function refreshEscTelaSelect() {
    const sel = $('esc-tela-select');
    if (!sel) return;
    sel.innerHTML = `<option value="">+ Elegir tela de Mi Taller...</option>` +
      state.telas.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.nombre)} (${fmtMoney(t.precio)}/m)</option>`).join('');
  }

  function renderEscMateriales() {
    const wrap = $('esc-materiales-list');
    wrap.innerHTML = escMateriales.map((m, idx) => `
      <div class="esc-line-row">
        <input type="text" data-esc-field="nombre" data-idx="${idx}" value="${escapeHtml(m.nombre)}" placeholder="Tela o fornitura">
        <input type="number" data-esc-field="cant" data-idx="${idx}" value="${m.cant}" step="any" min="0" placeholder="m/ud">
        <input type="number" data-esc-field="precio" data-idx="${idx}" value="${m.precio}" step="any" min="0" placeholder="€/ud">
        <button type="button" class="btn btn-ghost btn-xs" data-esc-del="${idx}" aria-label="Quitar">✕</button>
      </div>
    `).join('');
    recalcEscandallo();
  }

  function getEscandalloCalc() {
    const mat = escMateriales.reduce((a, m) => a + (Number(m.cant) || 0) * (Number(m.precio) || 0), 0);
    const hPat = Number($('esc-horas-pat').value) || 0;
    const hConf = Number($('esc-horas-conf').value) || 0;
    const tarifa = Number($('esc-tarifa').value) || 0;
    const mo = (hPat + hConf) * tarifa;
    const extras = Number($('esc-extras').value) || 0;
    const margenPct = Number($('esc-margen').value) || 0;
    const ivaPct = Number($('esc-iva').value) || 0;

    const coste = mat + mo + extras;
    const benef = coste * (margenPct / 100);
    const base = coste + benef;
    const ivaEur = base * (ivaPct / 100);
    const pvp = base + ivaEur;
    return { mat, mo, extras, coste, benef, base, ivaEur, pvp, hPat, hConf, tarifa, margenPct, ivaPct };
  }

  function recalcEscandallo() {
    const c = getEscandalloCalc();
    $('esc-out-mat').textContent = fmtMoney(c.mat + c.extras);
    $('esc-out-mo').textContent = fmtMoney(c.mo);
    $('esc-out-coste').textContent = fmtMoney(c.coste);
    $('esc-out-benef').textContent = fmtMoney(c.benef);
    $('esc-out-iva-info').textContent = `Base ${fmtMoney(c.base)} + IVA ${fmtMoney(c.ivaEur)}`;
    $('esc-out-pvp').textContent = fmtMoney(c.pvp);

    const denom = Math.max(0.01, c.base);
    $('esc-bar-mat').style.width = `${Math.round(((c.mat + c.extras) / denom) * 100)}%`;
    $('esc-bar-mo').style.width = `${Math.round((c.mo / denom) * 100)}%`;
    $('esc-bar-ben').style.width = `${Math.round((c.benef / denom) * 100)}%`;
  }

  function renderEscandallosList() {
    $('escandallos-list').innerHTML = state.escandallos.length
      ? state.escandallos.map((e) => `<div class="mini-item">
          <div class="mini-item-info">
            <strong>${escapeHtml(e.nombre)}</strong>
            <span>${escapeHtml(e.clienta || 'General')} · Coste ${fmtMoney(e.coste)} · PVP ${fmtMoney(e.pvp)}</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-secondary btn-xs" data-load-esc="${escapeHtml(e.id)}">Cargar</button>
            <button type="button" class="btn btn-ghost btn-xs" data-del-esc="${escapeHtml(e.id)}">🗑️</button>
          </div>
        </div>`).join('')
      : `<div class="empty-state">Aún no has guardado ningún presupuesto.</div>`;
  }

  function printEscandalloPdf() {
    const nombre = $('esc-nombre').value.trim() || 'Prenda a medida';
    const clienta = $('esc-clienta').value.trim() || 'Clienta';
    const c = getEscandalloCalc();
    const cfg = state.config || {};
    $('print-area').innerHTML = `
      <div class="print-doc">
        <div class="print-header">
          <div>
            <h1 class="print-brand">${escapeHtml(cfg.nombre || 'BIES')}</h1>
            <div>${escapeHtml(cfg.subtitulo || 'Atelier de Moda')}</div>
            <small>${escapeHtml(cfg.contacto || '')}</small>
          </div>
          <div style="text-align:right">
            <strong>PRESUPUESTO</strong><br>
            <small>Fecha: ${fmtDateEs(todayIso())}</small>
          </div>
        </div>
        <p><strong>Preparado para:</strong> ${escapeHtml(clienta)}</p>
        <table class="print-table">
          <thead><tr><th>Descripción</th><th style="text-align:right">Importe</th></tr></thead>
          <tbody>
            <tr><td>Diseño, patronaje, tejidos y confección artesanal:<br><strong>${escapeHtml(nombre)}</strong></td><td style="text-align:right" class="num">${fmtMoney(c.base)}</td></tr>
            <tr><td>IVA (${fmtNum(c.ivaPct, 0)} %)</td><td style="text-align:right" class="num">${fmtMoney(c.ivaEur)}</td></tr>
          </tbody>
        </table>
        <div class="print-total num">Total Presupuesto: ${fmtMoney(c.pvp)}</div>
        <p class="print-foot">Presupuesto válido durante 30 días. Incluye pruebas de ajuste en ${escapeHtml(cfg.nombre || 'BIES')}.</p>
      </div>
    `;
    window.print();
  }

  /* ==================== RENDER: TELATECA ==================== */
  function renderTelas() {
    const q = ($('search-telas')?.value || '').trim().toLowerCase();
    const list = state.telas.filter((t) => !q || `${t.nombre} ${t.composicion} ${t.colorNombre} ${t.proveedor} ${t.notas}`.toLowerCase().includes(q));
    $('telas-list').innerHTML = list.length
      ? list.map((t) => {
          const bajo = (Number(t.stock) || 0) <= (Number(t.minimo) || 0);
          const media = t.foto
            ? `<div class="swatch-box"><img src="${t.foto}" alt="${escapeHtml(t.nombre)}"></div>`
            : `<div class="swatch-box">${buildFabricSwatchSvg(t.textura, t.colorHex)}</div>`;
          return `<article class="card">
            ${media}
            <div class="row-between">
              <strong>${escapeHtml(t.nombre)}</strong>
              <span class="badge ${bajo ? 'badge-danger' : 'badge-ok'} num">${fmtNum(t.stock, 1)} m</span>
            </div>
            <div class="helper-inline">${escapeHtml(t.composicion || '—')} · ${escapeHtml(t.colorNombre || '')} · Ancho ${t.ancho || 150} cm</div>
            <div class="row-between num">
              <strong>${fmtMoney(t.precio)} / m</strong>
              <span class="helper-inline">${escapeHtml(t.proveedor || 'Sin proveedor')}</span>
            </div>
            ${t.notas ? `<p class="helper-note">${escapeHtml(t.notas)}</p>` : ''}
            <div class="btn-row">
              <button type="button" class="btn btn-secondary btn-xs" data-edit-tela="${escapeHtml(t.id)}">✏️ Editar</button>
              <button type="button" class="btn btn-ghost btn-xs" data-del-tela="${escapeHtml(t.id)}">🗑️</button>
            </div>
          </article>`;
        }).join('')
      : `<div class="empty-state">No hay telas en Mi Taller con ese filtro.</div>`;
    refreshEscTelaSelect();
  }

  function renderEnciclopedia() {
    const q = ($('search-enciclopedia')?.value || '').trim().toLowerCase();
    const list = ENCICLOPEDIA_TEJIDOS.filter((t) => !q || `${t.nombre} ${t.composicion} ${t.aguja} ${t.ideal}`.toLowerCase().includes(q));
    $('enciclopedia-list').innerHTML = list.map((t) => `
      <article class="card">
        <div class="swatch-box">${buildFabricSwatchSvg(t.textura, t.colorHex)}</div>
        <div class="row-between">
          <strong>${escapeHtml(t.nombre)}</strong>
          <span class="badge badge-accent">${escapeHtml(t.aguja)}</span>
        </div>
        <div class="helper-inline">${escapeHtml(t.composicion)}</div>
        <p class="helper-note">
          <strong>Caída:</strong> ${escapeHtml(t.caida)}<br>
          <strong>Encogimiento:</strong> ${escapeHtml(t.encogimiento)}<br>
          <strong>Plancha:</strong> ${escapeHtml(t.plancha)}<br>
          <strong>Ideal para:</strong> ${escapeHtml(t.ideal)}
        </p>
        <button type="button" class="btn btn-primary btn-xs" data-add-from-enc="${escapeHtml(t.id)}">+ Pasar a Mi Taller</button>
      </article>
    `).join('');
  }

  function renderProveedores() {
    const q = ($('search-proveedores')?.value || '').trim().toLowerCase();
    const list = state.proveedores.filter((p) => !q || `${p.nombre} ${p.especialidad} ${p.notas}`.toLowerCase().includes(q));
    $('proveedores-list').innerHTML = list.length
      ? list.map((p) => {
          const isUrl = /^https?:\/\//i.test(p.maps || '');
          const mapsLink = p.maps
            ? `<a href="${escapeHtml(isUrl ? p.maps : 'https://maps.google.com/?q=' + encodeURIComponent(p.maps))}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-xs">📍 Maps</a>`
            : '';
          return `<article class="card">
            <div class="row-between">
              <div>
                <strong>${escapeHtml(p.nombre)}</strong>
                <div class="helper-inline">${escapeHtml(p.especialidad || 'General')} · ${escapeHtml(p.telefono || 'Sin tel.')}</div>
              </div>
              <div class="btn-row">
                ${mapsLink}
                <button type="button" class="btn btn-secondary btn-xs" data-edit-prov="${escapeHtml(p.id)}">✏️</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-prov="${escapeHtml(p.id)}">🗑️</button>
              </div>
            </div>
            ${p.notas ? `<p class="helper-note">${escapeHtml(p.notas)}</p>` : ''}
          </article>`;
        }).join('')
      : `<div class="empty-state">No hay proveedores guardados todavía.</div>`;
  }

  /* ==================== MODALES: ABRIR Y RELLENAR ==================== */
  function openClientaModal(c = null) {
    $('cli-id').value = c ? c.id : '';
    $('cli-nombre').value = c ? c.nombre : '';
    $('cli-telefono').value = c ? (c.telefono || '') : '';
    const m = c?.medidas || {};
    $('cli-pecho').value = m.pecho ?? '';
    $('cli-cintura').value = m.cintura ?? '';
    $('cli-cadera').value = m.cadera ?? '';
    $('cli-talle-del').value = m.talleDel ?? '';
    $('cli-talle-esp').value = m.talleEsp ?? '';
    $('cli-espalda').value = m.espalda ?? '';
    $('cli-brazo').value = m.brazo ?? '';
    $('cli-largo').value = m.largo ?? '';
    $('cli-tacon').value = m.tacon ?? '';
    $('cli-notas').value = c ? (c.notas || '') : '';
    $('modal-clienta-title').textContent = c ? 'Editar Clienta y Medidas' : 'Nueva Clienta';
    openModal('modal-clienta');
  }

  function renderEncPhotosPreview() {
    $('enc-photos-preview').innerHTML = tempEncargoFotos.map((src, i) => `
      <div class="photo-thumb">
        <img src="${src}" alt="Foto ${i + 1}">
        <button type="button" class="photo-del" data-del-enc-photo="${i}">✕</button>
      </div>
    `).join('');
  }

  function openEncargoModal(e = null) {
    const sel = $('enc-clienta');
    sel.innerHTML = state.clientas.length
      ? state.clientas.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.nombre)}</option>`).join('')
      : `<option value="">(Crea primero una clienta)</option>`;
    $('enc-id').value = e ? e.id : '';
    if (e && e.clientaId) sel.value = e.clientaId;
    $('enc-tipo').value = e ? e.tipo : 'Invitada';
    $('enc-prenda').value = e ? e.prenda : '';
    $('enc-estado').value = e ? e.estado : 'Boceto';
    $('enc-fecha-prueba').value = e ? (e.fechaPrueba || '') : '';
    $('enc-fecha-evento').value = e ? (e.fechaEvento || '') : '';
    $('enc-precio').value = e ? (e.precio ?? '') : '';
    $('enc-senal').value = e ? (e.senal ?? '') : '';
    $('enc-notas').value = e ? (e.notas || '') : '';
    tempEncargoFotos = e ? [...(e.fotos || [])] : [];
    renderEncPhotosPreview();
    $('modal-encargo-title').textContent = e ? 'Editar Encargo' : 'Nuevo Encargo';
    openModal('modal-encargo');
  }

  function openLookModal(l = null) {
    $('look-id').value = l ? l.id : '';
    $('look-nombre').value = l ? l.nombre : '';
    $('look-coleccion').value = l ? l.coleccion : 'Primavera / Verano 2027';
    $('look-fase').value = l ? l.fase : 'Boceto';
    $('look-tela').value = l ? (l.tela || '') : '';
    const pal = l?.paleta || ['#e8dfd5', '#c28e5c', '#5c4033', '#1c1917'];
    $('look-c1').value = pal[0] || '#e8dfd5';
    $('look-c2').value = pal[1] || '#c28e5c';
    $('look-c3').value = pal[2] || '#5c4033';
    $('look-c4').value = pal[3] || '#1c1917';
    $('look-notas').value = l ? (l.notas || '') : '';
    tempLookFoto = l ? (l.foto || '') : '';
    $('look-photo-preview').innerHTML = tempLookFoto ? `<img src="${tempLookFoto}" alt="Boceto">` : '';
    $('btn-look-clear-photo').classList.toggle('hidden', !tempLookFoto);
    $('modal-look-title').textContent = l ? 'Editar Look' : 'Nuevo Look';
    openModal('modal-look');
  }

  function openTelaModal(t = null, fromEnc = null) {
    $('tela-id').value = t ? t.id : '';
    $('tela-nombre').value = t ? t.nombre : (fromEnc ? fromEnc.nombre : '');
    $('tela-composicion').value = t ? (t.composicion || '') : (fromEnc ? fromEnc.composicion : '');
    $('tela-color-hex').value = t ? (t.colorHex || '#8c3b3b') : (fromEnc ? fromEnc.colorHex : '#8c3b3b');
    $('tela-color-nombre').value = t ? (t.colorNombre || '') : (fromEnc ? fromEnc.colorNombre : '');
    $('tela-textura').value = t ? (t.textura || 'satin') : (fromEnc ? fromEnc.textura : 'satin');
    $('tela-ancho').value = t ? (t.ancho ?? 150) : 150;
    $('tela-stock').value = t ? (t.stock ?? 3) : 3;
    $('tela-min').value = t ? (t.minimo ?? 2) : 2;
    $('tela-precio').value = t ? (t.precio ?? 24) : 24;
    $('tela-proveedor').value = t ? (t.proveedor || '') : '';
    $('tela-notas').value = t ? (t.notas || '') : (fromEnc ? `Aguja ${fromEnc.aguja}. ${fromEnc.encogimiento}. Plancha: ${fromEnc.plancha}.` : '');
    tempTelaFoto = t ? (t.foto || '') : '';
    $('tela-photo-preview').innerHTML = tempTelaFoto ? `<img src="${tempTelaFoto}" alt="Tela">` : '';
    $('btn-tela-clear-photo').classList.toggle('hidden', !tempTelaFoto);
    $('modal-tela-title').textContent = t ? 'Editar Tela' : 'Añadir Tela a Mi Taller';
    openModal('modal-tela');
  }

  function openProveedorModal(p = null) {
    $('prov-id').value = p ? p.id : '';
    $('prov-nombre').value = p ? p.nombre : '';
    $('prov-esp').value = p ? (p.especialidad || '') : '';
    $('prov-tel').value = p ? (p.telefono || '') : '';
    $('prov-maps').value = p ? (p.maps || '') : '';
    $('prov-notas').value = p ? (p.notas || '') : '';
    $('modal-prov-title').textContent = p ? 'Editar Proveedor' : 'Nuevo Proveedor';
    openModal('modal-proveedor');
  }

  /* ==================== EXPORTACIÓN (.JSON Y .CSV) ==================== */
  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportCsv(filename, headers, rows) {
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.map(esc).join(';'))].join('\n');
    downloadBlob(csv, filename, 'text/csv;charset=utf-8;');
    showToast(`Exportado ${filename} ✅`, 'ok');
  }

  /* ==================== PANEL ADMIN ==================== */
  function updateAdminView() {
    const unlocked = sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    $('admin-lock-box').classList.toggle('hidden', unlocked);
    $('admin-panel-box').classList.toggle('hidden', !unlocked);
    if (unlocked) {
      $('cfg-nombre').value = state.config?.nombre || 'BIES';
      $('cfg-sub').value = state.config?.subtitulo || 'Atelier de Moda';
      $('cfg-contacto').value = state.config?.contacto || '';
      $('cfg-tarifa').value = state.config?.tarifaHora ?? 22;
    }
  }

  /* ==================== RENDER GLOBAL ==================== */
  function renderAll() {
    applyBrand();
    renderResumen();
    renderEncargos();
    renderClientas();
    renderLooks();
    renderEscandallosList();
    renderTelas();
    renderEnciclopedia();
    renderProveedores();
    updateStorageMeter();
  }

  /* ==================== INICIALIZACIÓN ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    state = loadState();
    applyTheme(localStorage.getItem(THEME_KEY) || 'light');
    applyBrand();
    showAppOrGate();

    // Iniciar escandallo con 1 línea base
    $('esc-tarifa').value = state.config?.tarifaHora ?? 22;
    escMateriales = [{ nombre: 'Tejido principal', cant: 2.5, precio: 28 }];
    renderEscMateriales();
    calcFaldaCapa();
    calcMetraje();
    renderAll();

    // Puerta de acceso
    $('auth-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const pass = $('auth-password').value.trim();
      const hash = await sha256Hex(pass);
      if (hash === ACCESS_HASH_SHA256) {
        sessionStorage.setItem(AUTH_SESSION_KEY, '1');
        if ($('auth-remember').checked) localStorage.setItem(AUTH_LOCAL_KEY, '1');
        $('auth-password').value = '';
        $('auth-error').classList.add('hidden');
        showAppOrGate();
        showToast('Bienvenida al Atelier ✨', 'ok');
      } else {
        $('auth-error').textContent = 'Clave incorrecta. Inténtalo de nuevo.';
        $('auth-error').classList.remove('hidden');
      }
    });

    // Cabecera
    $('btn-theme').onclick = () => applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    $('btn-reload').onclick = () => {
      const url = new URL(window.location.href);
      url.searchParams.set('r', Date.now().toString());
      window.location.href = url.toString();
    };
    $('btn-lock').onclick = () => {
      localStorage.removeItem(AUTH_LOCAL_KEY);
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      showAppOrGate();
    };
    $('btn-admin').onclick = () => {
      updateAdminView();
      openModal('modal-admin');
    };

    // Navegación
    document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    document.querySelectorAll('.subtab-btn').forEach((b) => b.addEventListener('click', () => switchSubtab(b)));

    // Botones rápidos Resumen
    document.querySelectorAll('.quick-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const q = b.dataset.quick;
        if (q === 'encargo') openEncargoModal();
        else if (q === 'clienta') openClientaModal();
        else if (q === 'tela') openTelaModal();
        else if (q === 'escandallo') switchTab('escandallo');
      });
    });

    // Búsquedas y filtros
    $('search-encargos').addEventListener('input', renderEncargos);
    $('search-clientas').addEventListener('input', renderClientas);
    $('search-telas').addEventListener('input', renderTelas);
    $('search-enciclopedia').addEventListener('input', renderEnciclopedia);
    $('search-proveedores').addEventListener('input', renderProveedores);
    $('filtro-coleccion').addEventListener('change', renderLooks);

    $('filtro-estado-encargos').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      filtroEstadoEncargo = chip.dataset.estado;
      $('filtro-estado-encargos').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderEncargos();
    });

    // Botones "Nuevo"
    $('btn-nuevo-encargo').onclick = () => openEncargoModal();
    $('btn-nueva-clienta').onclick = () => openClientaModal();
    $('btn-nuevo-look').onclick = () => openLookModal();
    $('btn-nueva-tela').onclick = () => openTelaModal();
    $('btn-nuevo-proveedor').onclick = () => openProveedorModal();

    // Patronaje en tiempo real
    ['pat-cintura', 'pat-largo', 'pat-tipo-capa'].forEach((id) => $(id).addEventListener('input', calcFaldaCapa));
    ['pat-prenda', 'pat-ancho', 'pat-talla-est'].forEach((id) => $(id).addEventListener('change', calcMetraje));
    $('conv-cm').addEventListener('input', () => { $('conv-in').value = ((Number($('conv-cm').value) || 0) / 2.54).toFixed(2); });
    $('conv-in').addEventListener('input', () => { $('conv-cm').value = ((Number($('conv-in').value) || 0) * 2.54).toFixed(1); });

    // Escandallo interacciones
    ['esc-horas-pat', 'esc-horas-conf', 'esc-tarifa', 'esc-extras', 'esc-margen', 'esc-iva'].forEach((id) => {
      $(id).addEventListener('input', recalcEscandallo);
    });
    $('esc-tela-select').addEventListener('change', (e) => {
      const t = state.telas.find((x) => x.id === e.target.value);
      if (t) {
        escMateriales.push({ nombre: `${t.nombre} (${t.colorNombre || ''})`.trim(), cant: 2, precio: Number(t.precio) || 0 });
        renderEscMateriales();
        e.target.value = '';
      }
    });
    $('btn-esc-add-mat').onclick = () => {
      escMateriales.push({ nombre: '', cant: 1, precio: 0 });
      renderEscMateriales();
    };
    $('esc-materiales-list').addEventListener('input', (e) => {
      const inp = e.target.closest('[data-esc-field]');
      if (!inp) return;
      const idx = Number(inp.dataset.idx);
      const field = inp.dataset.escField;
      escMateriales[idx][field] = field === 'nombre' ? inp.value : (Number(inp.value) || 0);
      recalcEscandallo();
    });
    $('esc-materiales-list').addEventListener('click', (e) => {
      const del = e.target.closest('[data-esc-del]');
      if (!del) return;
      escMateriales.splice(Number(del.dataset.escDel), 1);
      renderEscMateriales();
    });
    $('btn-esc-limpiar').onclick = () => {
      $('esc-nombre').value = '';
      $('esc-clienta').value = '';
      escMateriales = [{ nombre: 'Tejido principal', cant: 2.5, precio: 25 }];
      renderEscMateriales();
    };
    $('btn-esc-guardar').onclick = () => {
      const nombre = $('esc-nombre').value.trim();
      if (!nombre) return showToast('Pon un nombre a la prenda para guardar.', 'error');
      const c = getEscandalloCalc();
      state.escandallos.unshift({
        id: uid('esc'),
        fecha: todayIso(),
        nombre,
        clienta: $('esc-clienta').value.trim(),
        materiales: JSON.parse(JSON.stringify(escMateriales)),
        horasPat: c.hPat,
        horasConf: c.hConf,
        tarifa: c.tarifa,
        extras: c.extras,
        margen: c.margenPct,
        iva: c.ivaPct,
        coste: c.coste,
        base: c.base,
        pvp: c.pvp
      });
      if (saveState()) {
        renderEscandallosList();
        showToast('Escandallo guardado ✅', 'ok');
      }
    };
    $('btn-esc-pdf').onclick = printEscandalloPdf;
    $('btn-esc-wa').onclick = () => {
      const nombre = $('esc-nombre').value.trim() || 'Prenda a medida';
      const c = getEscandalloCalc();
      const marca = state.config?.nombre || 'BIES';
      const txt = `Hola ✨ Te envío el presupuesto de *${marca}*:\n• Prenda: ${nombre}\n• Importe total (IVA incl.): *${fmtMoney(c.pvp)}*\nIncluye patronaje, tejidos, confección artesanal y pruebas de ajuste.`;
      window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank', 'noopener,noreferrer');
    };

    // Fotos en modales
    $('btn-enc-add-photo').onclick = () => $('enc-foto-input').click();
    $('enc-foto-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (tempEncargoFotos.length >= MAX_FOTOS_ENCARGO) {
        showToast(`Máximo ${MAX_FOTOS_ENCARGO} fotos por encargo.`, 'error');
      } else {
        tempEncargoFotos.push(await compressImage(file));
        renderEncPhotosPreview();
      }
      e.target.value = '';
    });

    $('btn-look-add-photo').onclick = () => $('look-foto-input').click();
    $('look-foto-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      tempLookFoto = await compressImage(file);
      $('look-photo-preview').innerHTML = `<img src="${tempLookFoto}" alt="Boceto">`;
      $('btn-look-clear-photo').classList.remove('hidden');
      e.target.value = '';
    });
    $('btn-look-clear-photo').onclick = () => {
      tempLookFoto = '';
      $('look-photo-preview').innerHTML = '';
      $('btn-look-clear-photo').classList.add('hidden');
    };

    $('btn-tela-add-photo').onclick = () => $('tela-foto-input').click();
    $('tela-foto-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      tempTelaFoto = await compressImage(file);
      $('tela-photo-preview').innerHTML = `<img src="${tempTelaFoto}" alt="Tela">`;
      $('btn-tela-clear-photo').classList.remove('hidden');
      e.target.value = '';
    });
    $('btn-tela-clear-photo').onclick = () => {
      tempTelaFoto = '';
      $('tela-photo-preview').innerHTML = '';
      $('btn-tela-clear-photo').classList.add('hidden');
    };

    // Guardar formularios
    $('form-clienta').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('cli-id').value;
      const obj = {
        id: id || uid('cli'),
        nombre: $('cli-nombre').value.trim(),
        telefono: $('cli-telefono').value.trim(),
        medidas: {
          pecho: $('cli-pecho').value ? Number($('cli-pecho').value) : '',
          cintura: $('cli-cintura').value ? Number($('cli-cintura').value) : '',
          cadera: $('cli-cadera').value ? Number($('cli-cadera').value) : '',
          talleDel: $('cli-talle-del').value ? Number($('cli-talle-del').value) : '',
          talleEsp: $('cli-talle-esp').value ? Number($('cli-talle-esp').value) : '',
          espalda: $('cli-espalda').value ? Number($('cli-espalda').value) : '',
          brazo: $('cli-brazo').value ? Number($('cli-brazo').value) : '',
          largo: $('cli-largo').value ? Number($('cli-largo').value) : '',
          tacon: $('cli-tacon').value ? Number($('cli-tacon').value) : ''
        },
        notas: $('cli-notas').value.trim()
      };
      if (id) {
        const i = state.clientas.findIndex((x) => x.id === id);
        if (i >= 0) state.clientas[i] = obj;
      } else state.clientas.unshift(obj);
      if (saveState()) { closeModal('modal-clienta'); renderAll(); showToast('Clienta guardada ✅', 'ok'); }
    });

    $('form-encargo').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('enc-id').value;
      const obj = {
        id: id || uid('enc'),
        clientaId: $('enc-clienta').value,
        tipo: $('enc-tipo').value,
        prenda: $('enc-prenda').value.trim(),
        estado: $('enc-estado').value,
        fechaPrueba: $('enc-fecha-prueba').value,
        fechaEvento: $('enc-fecha-evento').value,
        precio: Number($('enc-precio').value) || 0,
        senal: Number($('enc-senal').value) || 0,
        notas: $('enc-notas').value.trim(),
        fotos: [...tempEncargoFotos]
      };
      if (id) {
        const i = state.encargos.findIndex((x) => x.id === id);
        if (i >= 0) state.encargos[i] = obj;
      } else state.encargos.unshift(obj);
      if (saveState()) { closeModal('modal-encargo'); closeModal('modal-encargo-detalle'); renderAll(); showToast('Encargo guardado ✅', 'ok'); }
    });

    $('form-look').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('look-id').value;
      const obj = {
        id: id || uid('look'),
        nombre: $('look-nombre').value.trim(),
        coleccion: $('look-coleccion').value.trim(),
        fase: $('look-fase').value,
        tela: $('look-tela').value.trim(),
        paleta: [$('look-c1').value, $('look-c2').value, $('look-c3').value, $('look-c4').value],
        notas: $('look-notas').value.trim(),
        foto: tempLookFoto
      };
      if (id) {
        const i = state.looks.findIndex((x) => x.id === id);
        if (i >= 0) state.looks[i] = obj;
      } else state.looks.unshift(obj);
      if (saveState()) { closeModal('modal-look'); renderAll(); showToast('Look guardado ✅', 'ok'); }
    });

    $('form-tela').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('tela-id').value;
      const obj = {
        id: id || uid('tel'),
        nombre: $('tela-nombre').value.trim(),
        composicion: $('tela-composicion').value.trim(),
        colorHex: $('tela-color-hex').value,
        colorNombre: $('tela-color-nombre').value.trim(),
        textura: $('tela-textura').value,
        ancho: Number($('tela-ancho').value) || 150,
        stock: Number($('tela-stock').value) || 0,
        minimo: Number($('tela-min').value) || 0,
        precio: Number($('tela-precio').value) || 0,
        proveedor: $('tela-proveedor').value.trim(),
        notas: $('tela-notas').value.trim(),
        foto: tempTelaFoto
      };
      if (id) {
        const i = state.telas.findIndex((x) => x.id === id);
        if (i >= 0) state.telas[i] = obj;
      } else state.telas.unshift(obj);
      if (saveState()) { closeModal('modal-tela'); renderAll(); showToast('Tela guardada en Mi Taller ✅', 'ok'); }
    });

    $('form-proveedor').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('prov-id').value;
      const obj = {
        id: id || uid('prov'),
        nombre: $('prov-nombre').value.trim(),
        especialidad: $('prov-esp').value.trim(),
        telefono: $('prov-tel').value.trim(),
        maps: $('prov-maps').value.trim(),
        notas: $('prov-notas').value.trim()
      };
      if (id) {
        const i = state.proveedores.findIndex((x) => x.id === id);
        if (i >= 0) state.proveedores[i] = obj;
      } else state.proveedores.unshift(obj);
      if (saveState()) { closeModal('modal-proveedor'); renderAll(); showToast('Proveedor guardado ✅', 'ok'); }
    });

    // Clicks delegados globales
    document.body.addEventListener('click', (e) => {
      const goto = e.target.closest('[data-goto-tab]');
      if (goto) return switchTab(goto.dataset.gotoTab);

      const closeM = e.target.closest('[data-close-modal]');
      if (closeM) return closeModal(closeM.dataset.closeModal);

      const delEncPhoto = e.target.closest('[data-del-enc-photo]');
      if (delEncPhoto) {
        tempEncargoFotos.splice(Number(delEncPhoto.dataset.delEncPhoto), 1);
        return renderEncPhotosPreview();
      }

      const openEnc = e.target.closest('[data-open-encargo]');
      if (openEnc) return openEncargoDetalle(openEnc.dataset.openEncargo);

      const editEnc = e.target.closest('[data-edit-encargo]');
      if (editEnc) {
        closeModal('modal-encargo-detalle');
        const item = state.encargos.find((x) => x.id === editEnc.dataset.editEncargo);
        return item && openEncargoModal(item);
      }

      const delEnc = e.target.closest('[data-del-encargo]');
      if (delEnc) {
        return askConfirm('Eliminar encargo', '¿Seguro que quieres borrar este encargo?', () => {
          state.encargos = state.encargos.filter((x) => x.id !== delEnc.dataset.delEncargo);
          saveState(); closeModal('modal-encargo-detalle'); renderAll(); showToast('Encargo eliminado.');
        });
      }

      const pdfEnc = e.target.closest('[data-pdf-encargo]');
      if (pdfEnc) return printEncargoPdf(pdfEnc.dataset.pdfEncargo);

      const waEnc = e.target.closest('[data-wa-encargo]');
      if (waEnc) return sendWhatsAppEncargo(waEnc.dataset.waEncargo);

      const editCli = e.target.closest('[data-edit-clienta]');
      if (editCli) {
        const c = state.clientas.find((x) => x.id === editCli.dataset.editClienta);
        return c && openClientaModal(c);
      }

      const delCli = e.target.closest('[data-del-clienta]');
      if (delCli) {
        return askConfirm('Eliminar clienta', '¿Borrar esta clienta y su ficha de medidas?', () => {
          state.clientas = state.clientas.filter((x) => x.id !== delCli.dataset.delClienta);
          saveState(); renderAll(); showToast('Clienta eliminada.');
        });
      }

      const editLook = e.target.closest('[data-edit-look]');
      if (editLook) {
        const l = state.looks.find((x) => x.id === editLook.dataset.editLook);
        return l && openLookModal(l);
      }

      const delLook = e.target.closest('[data-del-look]');
      if (delLook) {
        return askConfirm('Eliminar look', '¿Borrar este look de la colección?', () => {
          state.looks = state.looks.filter((x) => x.id !== delLook.dataset.delLook);
          saveState(); renderAll(); showToast('Look eliminado.');
        });
      }

      const loadEsc = e.target.closest('[data-load-esc]');
      if (loadEsc) {
        const sc = state.escandallos.find((x) => x.id === loadEsc.dataset.loadEsc);
        if (!sc) return;
        $('esc-nombre').value = sc.nombre;
        $('esc-clienta').value = sc.clienta || '';
        $('esc-horas-pat').value = sc.horasPat;
        $('esc-horas-conf').value = sc.horasConf;
        $('esc-tarifa').value = sc.tarifa;
        $('esc-extras').value = sc.extras;
        $('esc-margen').value = sc.margen;
        $('esc-iva').value = sc.iva;
        escMateriales = JSON.parse(JSON.stringify(sc.materiales || []));
        renderEscMateriales();
        showToast('Presupuesto cargado en la calculadora.');
        return;
      }

      const delEsc = e.target.closest('[data-del-esc]');
      if (delEsc) {
        state.escandallos = state.escandallos.filter((x) => x.id !== delEsc.dataset.delEsc);
        saveState(); renderEscandallosList(); showToast('Presupuesto eliminado.');
        return;
      }

      const editTela = e.target.closest('[data-edit-tela]');
      if (editTela) {
        const t = state.telas.find((x) => x.id === editTela.dataset.editTela);
        return t && openTelaModal(t);
      }

      const delTela = e.target.closest('[data-del-tela]');
      if (delTela) {
        return askConfirm('Eliminar tela', '¿Borrar esta tela de Mi Taller?', () => {
          state.telas = state.telas.filter((x) => x.id !== delTela.dataset.delTela);
          saveState(); renderAll(); showToast('Tela eliminada.');
        });
      }

      const fromEnc = e.target.closest('[data-add-from-enc]');
      if (fromEnc) {
        const base = ENCICLOPEDIA_TEJIDOS.find((x) => x.id === fromEnc.dataset.addFromEnc);
        return base && openTelaModal(null, base);
      }

      const editProv = e.target.closest('[data-edit-prov]');
      if (editProv) {
        const p = state.proveedores.find((x) => x.id === editProv.dataset.editProv);
        return p && openProveedorModal(p);
      }

      const delProv = e.target.closest('[data-del-prov]');
      if (delProv) {
        return askConfirm('Eliminar proveedor', '¿Borrar este proveedor?', () => {
          state.proveedores = state.proveedores.filter((x) => x.id !== delProv.dataset.delProv);
          saveState(); renderAll(); showToast('Proveedor eliminado.');
        });
      }
    });

    // Confirmación modal
    $('btn-confirm-ok').onclick = () => {
      const cb = pendingConfirmCb;
      pendingConfirmCb = null;
      closeModal('modal-confirm');
      if (typeof cb === 'function') cb();
    };

    // Admin login & acciones
    $('form-admin-login').addEventListener('submit', async (e) => {
      e.preventDefault();
      const hash = await sha256Hex($('admin-pass-input').value.trim());
      if (hash === ADMIN_HASH_SHA256) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        $('admin-pass-input').value = '';
        $('admin-login-error').classList.add('hidden');
        updateAdminView();
        showToast('Panel Admin desbloqueado 🔓', 'ok');
      } else {
        $('admin-login-error').textContent = 'Clave de administración incorrecta.';
        $('admin-login-error').classList.remove('hidden');
      }
    });

    $('form-brand-config').addEventListener('submit', (e) => {
      e.preventDefault();
      state.config = {
        nombre: $('cfg-nombre').value.trim() || 'BIES',
        subtitulo: $('cfg-sub').value.trim() || 'Atelier de Moda',
        contacto: $('cfg-contacto').value.trim(),
        tarifaHora: Number($('cfg-tarifa').value) || 22
      };
      $('esc-tarifa').value = state.config.tarifaHora;
      recalcEscandallo();
      saveState();
      applyBrand();
      showToast('Identidad del atelier guardada ✅', 'ok');
    });

    $('btn-backup-export').onclick = () => {
      downloadBlob(JSON.stringify(state, null, 2), `BIES_backup_${todayIso()}.json`, 'application/json');
      showToast('Copia .json descargada ✅', 'ok');
    };
    $('btn-backup-import').onclick = () => $('input-backup-file').click();
    $('input-backup-file').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.clientas)) throw new Error('inválido');
          state = parsed;
          saveState();
          renderAll();
          showToast('Copia .json restaurada ✅', 'ok');
        } catch (_) {
          showToast('El archivo .json no es válido.', 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('btn-csv-encargos').onclick = () => exportCsv(
      `BIES_encargos_${todayIso()}.csv`,
      ['Clienta', 'Categoria', 'Prenda', 'Fase', 'Proxima Prueba', 'Entrega/Evento', 'Precio', 'Senal', 'Saldo'],
      state.encargos.map((e) => {
        const c = getClientaById(e.clientaId);
        return [c ? c.nombre : '', e.tipo, e.prenda, e.estado, e.fechaPrueba, e.fechaEvento, e.precio, e.senal, Math.max(0, e.precio - e.senal)];
      })
    );
    $('btn-csv-clientas').onclick = () => exportCsv(
      `BIES_clientas_${todayIso()}.csv`,
      ['Nombre', 'Telefono', 'Pecho', 'Cintura', 'Cadera', 'Talle Del', 'Talle Esp', 'Espalda', 'Brazo', 'Largo', 'Tacon', 'Notas'],
      state.clientas.map((c) => {
        const m = c.medidas || {};
        return [c.nombre, c.telefono, m.pecho, m.cintura, m.cadera, m.talleDel, m.talleEsp, m.espalda, m.brazo, m.largo, m.tacon, c.notas];
      })
    );
    $('btn-csv-telas').onclick = () => exportCsv(
      `BIES_telas_${todayIso()}.csv`,
      ['Nombre', 'Composicion', 'Color', 'Ancho cm', 'Stock m', 'Minimo m', 'Precio EUR/m', 'Proveedor', 'Notas'],
      state.telas.map((t) => [t.nombre, t.composicion, t.colorNombre, t.ancho, t.stock, t.minimo, t.precio, t.proveedor, t.notas])
    );

    $('btn-clean-exec').onclick = () => {
      if ($('clean-confirm-input').value.trim() !== 'LIMPIAR') {
        return showToast('Escribe LIMPIAR en mayúsculas para confirmar.', 'error');
      }
      document.querySelectorAll('.clean-opt:checked').forEach((chk) => {
        if (Array.isArray(state[chk.value])) state[chk.value] = [];
        chk.checked = false;
      });
      $('clean-confirm-input').value = '';
      saveState();
      renderAll();
      showToast('Limpieza selectiva completada ✅', 'ok');
    };

    $('btn-restore-demo').onclick = () => {
      askConfirm('Cargar ejemplos iniciales', 'Se sustituirán los datos actuales por los ejemplos de prueba de BIES.', () => {
        state = createDemoData();
        saveState();
        renderAll();
        showToast('Ejemplos iniciales restaurados ✅', 'ok');
      });
    };
  });
})();