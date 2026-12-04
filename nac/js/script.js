/* ==========================================================================
   NAC - Núcleo de Arte e Cultura
   PARTE 1 — CONTEÚDO DO SITE (é aqui que você atualiza as informações)
   PARTE 2 — CÓDIGO DO SITE (não precisa mexer)

   Como atualizar:
   - Novo evento ......... copie um bloco de EVENTOS e troque os textos.
   - Nova foto ........... adicione um bloco em GALERIA_FOTOS.
   - Novo vídeo .......... adicione um bloco em GALERIA_VIDEOS (veja o exemplo).
   - Trabalho de estudante adicione um bloco em GALERIA_TRABALHOS.
   - Datas ............... use o formato AAAA-MM-DD (ex.: "2026-10-21").
                            Sem data? use  data: null  e  dataTexto: "A definir".
   - Cores ............... "pink", "lime", "blue", "yellow" ou "green".
   - O site separa sozinho o que é "próximo" e o que já foi "realizado".
   ========================================================================== */

/* ===================== PARTE 1 — CONTEÚDO ===================== */

const SITE = {
  instagram: {
    url: "https://www.instagram.com/nucleodeartecultura/",
    usuario: "@nucleodeartecultura",
  },
  youtube: {
    url: "", // cole aqui o link do canal para o botão virar link
    nome: "Canal da Cultura - IFSULDEMINAS",
  },
  // Cole o e-mail do NAC para ativar o formulário de contato.
  // Enquanto estiver vazio, o formulário não aparece.
  email: "",
};

const EVENTOS = [
  {
    id: "jardim-de-tracos",
    titulo: "Jardim de Traços",
    tipo: "Festival de Artes Visuais",
    data: "2026-04-30",
    horario: "", // ex.: "14h às 17h30"
    local: "", // ex.: "Auditório Central"
    status: "",
    cor: "pink",
    descricao: "Festival de Artes Visuais do NAC.",
    inscricao: null, // ex.: { url: "https://...", rotulo: "Fazer inscrição" }
    fotos: [], // ex.: [{ img: "https://...", alt: "Descrição da foto" }]
  },
  {
    id: "as-quatro-estacoes",
    titulo: "As Quatro Estações",
    tipo: "Festival de Música",
    data: null,
    dataTexto: "A definir",
    horario: "",
    local: "",
    status: "Adiado",
    cor: "green",
    descricao: "Festival de Música do NAC, adiado por motivos de logística. A nova data será divulgada em breve pelos canais oficiais.",
    inscricao: null,
    fotos: [],
  },
  {
    id: "mova-2026",
    titulo: "MOVA",
    tipo: "Festival de Dança",
    data: "2026-10-21",
    horario: "",
    local: "",
    status: "Confirmado",
    cor: "blue",
    descricao: "Festival de Dança do NAC, com o tema “Todo espaço é palco”.",
    inscricao: null,
    fotos: [],
  },
];

const NOTICIAS = [
  {
    destaque: true,
    rotulo: "Festival MOVA 2026",
    titulo: "Todo espaço é palco",
    texto: "Nosso Festival de Dança acontece normalmente! A dança continua ocupando seu espaço.",
    evento: "mova-2026", // liga ao evento da agenda (opcional)
    img: "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?auto=format&fit=crop&w=600&q=80",
    alt: "Público em um festival cultural",
  },
  {
    rotulo: "Aviso importante",
    titulo: "Festival Musical As Quatro Estações",
    texto: "Adiado por motivos de logística. Nova data será divulgada em breve pelos canais oficiais.",
    evento: "as-quatro-estacoes",
  },
];

const PROJETOS = [
  {
    titulo: "Canto Coral IFSULDEMINAS",
    categoria: "Música",
    cor: "pink",
    objetivo: "Desenvolver percepção vocal e integrar a comunidade acadêmica em festivais regionais.",
    img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    alt: "Canto Coral IFSULDEMINAS",
  },
  {
    titulo: "Grupo Teatral “Expressão Livre”",
    categoria: "Artes Cênicas",
    cor: "blue",
    objetivo: "Trabalhar desinibição, expressão corporal e montagem de peças dramáticas.",
    img: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=800&q=80",
    alt: "Grupo Teatral Expressão Livre",
  },
];

const GALERIA_FOTOS = [
  {
    titulo: "Exposição Entre Barros e Brasis",
    emoji: "🖼️",
    img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80",
    alt: "Quadros expostos em uma galeria",
  },
  {
    titulo: "Encontro de Corais",
    emoji: "🎵",
    img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80",
    alt: "Apresentação musical em um palco",
  },
  {
    titulo: "Oficinas de Desenho e Pintura",
    emoji: "🎨",
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    alt: "Materiais de desenho e pintura sobre uma bancada",
  },
];

// Vídeos: use youtubeId (parte final do link do YouTube) OU src (arquivo .mp4).
// Para arquivos .mp4, informe "legendas" (arquivo .vtt) — as legendas são obrigatórias.
const GALERIA_VIDEOS = [
  // {
  //   titulo: "Encontro de Corais 2026",
  //   youtubeId: "AbCdEfGhIjK",
  // },
  // {
  //   titulo: "Apresentação do grupo teatral",
  //   src: "/video/teatro.mp4",
  //   poster: "/img/teatro.jpg",
  //   legendas: "/video/teatro.vtt",
  // },
];

const GALERIA_TRABALHOS = [
  // {
  //   titulo: "Nome do trabalho",
  //   autor: "Nome do estudante",
  //   descricao: "Uma frase sobre o trabalho.",
  //   img: "/img/trabalho.jpg",
  //   alt: "Descrição da imagem para leitores de tela",
  // },
];

const MEMORIA = [
  {
    ano: "Ano 2020",
    cor: "pink",
    titulo: "Criação e fundação do NAC",
    texto: "Instituição oficial via portaria e criação dos primeiros editais de extensão artística.",
  },
  {
    ano: "Ano 2022",
    cor: "lime",
    titulo: "Lançamento do Canto Coral e dos grupos de artes",
    texto: "Formação do coral com mais de 40 vozes ativas e expansão das oficinas presenciais.",
  },
];

/* ===================== PARTE 2 — CÓDIGO ===================== */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;

  /* ---------- Estado editável (Admin + localStorage) ---------- */

  const ADMIN_STORAGE_KEY = "nac-admin-data-v1";
  const ADMIN_SESSION_KEY = "nac-admin-session";
  const ADMIN_PASS_KEY = "nac-admin-pass";
  const DEFAULT_ADMIN_PASS = "nac2026";

  const DEFAULT_TEXTOS = {
    heroTag: "Todo espaço é palco",
    heroText: "Espaço de integração, desenvolvimento artístico e fortalecimento da identidade cultural acadêmica e comunitária do Sul de Minas.",
    heroImg: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    heroBadge: "Oficinas Culturais",
    heroCaption: "Vivências Artísticas no Campus Machado / IFSULDEMINAS",
    localEndereco: "IFSULDEMINAS • Campus Machado — Rod. Machado - Paraguaçu, km 03, Santo Antônio, Machado - MG, CEP 37750-000.",
    sobreP1: "O Núcleo de Arte e Cultura fomenta o acesso à cultura e promove o desenvolvimento integral dos estudantes através da arte.",
    sobreP2: "Este site reúne em um só lugar as ações de Arte e Cultura do Campus Machado: os eventos que vão acontecer, os projetos em andamento e o registro do que já foi realizado.",
    footerCampus: "Instituto Federal do Sul de Minas Gerais • Campus Machado",
  };

  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  const defaultState = () => ({
    site: {
      instagram: clone(SITE.instagram),
      youtube: clone(SITE.youtube),
      email: SITE.email || "",
      contatosExtras: [],
    },
    textos: clone(DEFAULT_TEXTOS),
    eventos: clone(EVENTOS),
    noticias: clone(NOTICIAS),
    projetos: clone(PROJETOS),
    galeriaFotos: clone(GALERIA_FOTOS),
    galeriaVideos: clone(GALERIA_VIDEOS),
    galeriaTrabalhos: clone(GALERIA_TRABALHOS),
    memoria: clone(MEMORIA),
  });

  const loadState = () => {
    const baseState = defaultState();
    try {
      const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (!raw) return baseState;
      const parsed = JSON.parse(raw);
      return {
        ...baseState,
        ...parsed,
        site: { ...baseState.site, ...(parsed.site || {}) },
        textos: { ...baseState.textos, ...(parsed.textos || {}) },
      };
    } catch {
      return baseState;
    }
  };

  let STATE = loadState();

  const saveState = () => {
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(STATE));
    } catch {
      /* armazenamento indisponível ou cheio */
    }
    renderAll();
  };

  const getAdminPass = () => {
    try {
      return localStorage.getItem(ADMIN_PASS_KEY) || DEFAULT_ADMIN_PASS;
    } catch {
      return DEFAULT_ADMIN_PASS;
    }
  };

  let isAdmin = false;
  try {
    isAdmin = sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
  } catch {
    isAdmin = false;
  }

  /* ---------- Utilidades ---------- */

  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const MESES_LONGOS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const TITULOS = {
    home: "Início",
    sobre: "Sobre o NAC",
    agenda: "Agenda",
    projetos: "Projetos e Ações",
    galeria: "Galeria",
    divulgacao: "Notícias",
    memoria: "Memória",
    contatos: "Contato",
  };

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const safeUrl = (url) => (/^(https?:|mailto:|tel:|#|\/|data:image\/)/i.test(url || "") ? url : "");

  const externalLink = (url, classes, inner) =>
    `<a href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer" class="${classes}">${inner}<span class="visually-hidden"> (abre em nova aba)</span></a>`;

  const imgTag = ({ src, alt, w = 800, h = 600, sizes = "100vw" }) => {
    const safeSrc = safeUrl(src);
    const isUnsplash = safeSrc.includes("images.unsplash.com");
    const at = (width) => safeSrc.replace(/w=\d+/, `w=${width}`);
    const srcset = isUnsplash ? ` srcset="${esc(at(400))} 400w, ${esc(at(800))} 800w" sizes="${sizes}"` : "";
    return `<img src="${esc(isUnsplash ? at(800) : safeSrc)}"${srcset} alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
  };

  const emptyState = ({ icone, titulo, texto, link }) => `
    <div class="empty">
      <i class="${icone}" aria-hidden="true"></i>
      <div>
        <h3>${esc(titulo)}</h3>
        <p>${esc(texto)}</p>
        ${link ? `<a class="text-link" href="${esc(link.href)}">${esc(link.rotulo)}</a>` : ""}
      </div>
    </div>`;

  /* ---------- Datas e status dos eventos ---------- */

  const parseDate = (iso) => (iso ? new Date(`${iso}T00:00:00`) : null);

  const startOfToday = () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const eventState = (ev) => {
    const d = parseDate(ev.data);
    if (!d) return "indefinido";
    const t = startOfToday().getTime();
    if (d.getTime() < t) return "passado";
    if (d.getTime() === t) return "hoje";
    return "futuro";
  };

  const statusInfo = (ev) => {
    const state = eventState(ev);
    if (state === "passado") return { label: "Realizado", cls: "realizado" };
    if (state === "hoje") return { label: "Hoje", cls: "hoje" };
    const s = (ev.status || "").toLowerCase();
    if (s === "adiado") return { label: "Adiado", cls: "adiado" };
    if (s === "confirmado") return { label: "Confirmado", cls: "confirmado" };
    return { label: ev.status || (state === "futuro" ? "Em breve" : "A definir"), cls: "breve" };
  };

  const timeOf = (ev) => parseDate(ev.data)?.getTime() ?? Infinity;
  const upcomingEvents = () =>
    STATE.eventos.filter((ev) => eventState(ev) !== "passado").sort((a, b) => (timeOf(a) === timeOf(b) ? 0 : timeOf(a) - timeOf(b)));
  const pastEvents = () => STATE.eventos.filter((ev) => eventState(ev) === "passado").sort((a, b) => timeOf(b) - timeOf(a));

  const longDate = (ev) => {
    const d = parseDate(ev.data);
    return d ? `${d.getDate()} de ${MESES_LONGOS[d.getMonth()]} de ${d.getFullYear()}` : ev.dataTexto || "A definir";
  };

  /* ---------- Montagem dos blocos ---------- */

  const eventRow = (ev) => {
    const st = statusInfo(ev);
    const d = parseDate(ev.data);
    const cor = ev.cor || "pink";
    const tile = d
      ? `<span class="agenda-date date-${esc(cor)}"><span class="agenda-day">${String(d.getDate()).padStart(2, "0")}</span><span class="agenda-month">${MESES[d.getMonth()]} ${d.getFullYear()}</span></span>`
      : `<span class="agenda-date agenda-date-text date-${esc(cor)}">${esc(ev.dataTexto || "A definir")}</span>`;
    return `
      <li class="agenda-row">
        ${tile}
        <div class="agenda-info">
          <a class="agenda-name" href="#evento-${esc(ev.id)}">${esc(ev.titulo)}</a>
          <span class="agenda-type">${esc(ev.tipo)}</span>
        </div>
        <span class="status status-${st.cls}">${st.label}</span>
      </li>`;
  };

  const eventList = (list, vazio) =>
    list.length ? `<ul class="agenda-list">${list.map(eventRow).join("")}</ul>` : emptyState(vazio);

  const CONTACT_ICONS = {
    whatsapp: "fa-brands fa-whatsapp",
    telefone: "fa-solid fa-phone",
    email: "fa-solid fa-envelope",
    site: "fa-solid fa-globe",
    outro: "fa-solid fa-address-book",
  };

  const canaisHome = () => {
    const items = [];
    if (STATE.site.instagram?.usuario || STATE.site.instagram?.url) {
      const igInner = `<i class="fa-brands fa-instagram" aria-hidden="true"></i><span><span class="channel-name">Instagram</span><span class="channel-handle">${esc(STATE.site.instagram.usuario || STATE.site.instagram.url)}</span></span>`;
      items.push(
        STATE.site.instagram.url
          ? externalLink(STATE.site.instagram.url, "channel", igInner)
          : `<div class="channel">${igInner}</div>`
      );
    }
    if (STATE.site.youtube?.nome || STATE.site.youtube?.url) {
      const ytInner = `<i class="fa-brands fa-youtube" aria-hidden="true"></i><span><span class="channel-name">YouTube</span><span class="channel-handle">${esc(STATE.site.youtube.nome || STATE.site.youtube.url)}</span></span>`;
      items.push(
        STATE.site.youtube.url
          ? externalLink(STATE.site.youtube.url, "channel channel-blue", ytInner)
          : `<div class="channel channel-blue">${ytInner}</div>`
      );
    }
    (STATE.site.contatosExtras || []).forEach((c) => {
      const icon = CONTACT_ICONS[c.tipo] || CONTACT_ICONS.outro;
      const inner = `<i class="${icon}" aria-hidden="true"></i><span><span class="channel-name">${esc(c.rotulo)}</span><span class="channel-handle">${esc(c.valor)}</span></span>`;
      items.push(c.url ? externalLink(c.url, "channel channel-blue", inner) : `<div class="channel channel-blue">${inner}</div>`);
    });
    return items.length ? `<div class="channel-list">${items.join("")}</div>` : `<p class="about-text">Nenhum canal cadastrado.</p>`;
  };

  const canaisContato = () => {
    const rows = [];
    if (STATE.site.instagram?.usuario || STATE.site.instagram?.url) {
      const igInner = `<i class="fa-brands fa-instagram icon-pink" aria-hidden="true"></i><span><b>Instagram:</b> ${esc(STATE.site.instagram.usuario || STATE.site.instagram.url)}</span>`;
      rows.push(
        `<li>${
          STATE.site.instagram.url
            ? externalLink(STATE.site.instagram.url, "contact-row", igInner)
            : `<p class="contact-row">${igInner}</p>`
        }</li>`
      );
    }
    if (STATE.site.youtube?.nome || STATE.site.youtube?.url) {
      const ytInner = `<i class="fa-brands fa-youtube icon-blue" aria-hidden="true"></i><span><b>YouTube:</b> ${esc(STATE.site.youtube.nome || STATE.site.youtube.url)}</span>`;
      rows.push(
        `<li>${
          STATE.site.youtube.url
            ? externalLink(STATE.site.youtube.url, "contact-row", ytInner)
            : `<p class="contact-row">${ytInner}</p>`
        }</li>`
      );
    }
    if (STATE.site.email) {
      rows.push(`<li><a class="contact-row" href="mailto:${esc(STATE.site.email)}"><i class="fa-solid fa-envelope icon-pink" aria-hidden="true"></i><span><b>E-mail:</b> ${esc(STATE.site.email)}</span></a></li>`);
    }
    (STATE.site.contatosExtras || []).forEach((c) => {
      const icon = CONTACT_ICONS[c.tipo] || CONTACT_ICONS.outro;
      const inner = `<i class="${icon} icon-blue" aria-hidden="true"></i><span><b>${esc(c.rotulo)}:</b> ${esc(c.valor)}</span>`;
      rows.push(`<li>${c.url ? externalLink(c.url, "contact-row", inner) : `<p class="contact-row">${inner}</p>`}</li>`);
    });
    return rows.length ? `<ul class="contact-list">${rows.join("")}</ul>` : `<p class="about-text">Nenhum contato cadastrado.</p>`;
  };

  const contatoForm = () =>
    STATE.site.email
      ? `<form class="form" data-contact-form>
          <div><label for="c-nome">Nome ou entidade</label><input id="c-nome" name="nome" type="text" autocomplete="name" required></div>
          <div><label for="c-msg">Mensagem</label><textarea id="c-msg" name="mensagem" rows="4" required></textarea></div>
          <button type="submit" class="btn btn-primary"><i class="fa-regular fa-paper-plane" aria-hidden="true"></i><span>Enviar mensagem</span></button>
          <p class="about-text">Ao enviar, abrimos o seu programa de e-mail com a mensagem pronta.</p>
        </form>`
      : `<p class="about-text">Para enviar propostas, tirar dúvidas ou sugerir melhorias neste site, mande uma mensagem direta pelo Instagram do NAC.</p>
         ${STATE.site.instagram?.url ? externalLink(STATE.site.instagram.url, "btn btn-primary", `<i class="fa-brands fa-instagram" aria-hidden="true"></i><span>Chamar no Instagram</span>`) : ""}`;

  const projetos = () => `
    <div class="project-grid">
      ${STATE.projetos.map(
        (p) => `
        <article class="project-card">
          <div class="project-media">
            ${imgTag({ src: p.img, alt: p.alt || p.titulo, sizes: "(min-width: 768px) 50vw, 100vw" })}
            <span class="pill pill-${esc(p.cor || "pink")}">${esc(p.categoria)}</span>
          </div>
          <div class="project-body">
            <h3 class="project-title">${esc(p.titulo)}</h3>
            <p class="project-text"><b>Objetivo:</b> ${esc(p.objetivo)}</p>
          </div>
        </article>`
      ).join("")}
    </div>`;

  const galeriaFotos = () =>
    STATE.galeriaFotos.length
      ? `<div class="gallery-grid">${STATE.galeriaFotos.map(
          (f) => `
          <figure class="gallery-card">
            <div class="gallery-media">${imgTag({ src: f.img, alt: f.alt || f.titulo, w: 600, h: 400, sizes: "(min-width: 768px) 33vw, 100vw" })}</div>
            <figcaption><span><span aria-hidden="true">${esc(f.emoji || "")}</span> ${esc(f.titulo)}</span></figcaption>
          </figure>`
        ).join("")}</div>`
      : emptyState({ icone: "fa-regular fa-image", titulo: "Ainda não há fotos", texto: "Os registros fotográficos serão publicados aqui." });

  const galeriaVideos = () =>
    STATE.galeriaVideos.length
      ? `<div class="gallery-grid">${STATE.galeriaVideos.map((v, i) => {
          const poster = v.poster || (v.youtubeId ? `https://i.ytimg.com/vi/${encodeURIComponent(v.youtubeId)}/hqdefault.jpg` : "");
          return `
          <figure class="gallery-card">
            <div class="gallery-media">
              <button type="button" class="video-play" data-video-index="${i}" aria-label="Reproduzir vídeo: ${esc(v.titulo)}">
                ${poster ? `<img src="${esc(poster)}" alt="" width="480" height="360" loading="lazy" decoding="async">` : ""}
                <span class="video-icon"><i class="fa-solid fa-play" aria-hidden="true"></i></span>
              </button>
            </div>
            <figcaption><span>${esc(v.titulo)}</span><small>Vídeo com legendas</small></figcaption>
          </figure>`;
        }).join("")}</div>`
      : emptyState({
          icone: "fa-solid fa-film",
          titulo: "Os vídeos chegam em breve",
          texto: "Todos os vídeos serão publicados com legendas. Enquanto isso, assista às apresentações no canal do YouTube.",
          link: STATE.site.youtube?.url ? { href: STATE.site.youtube.url, rotulo: "Abrir o canal no YouTube" } : null,
        });

  const galeriaTrabalhos = () =>
    STATE.galeriaTrabalhos.length
      ? `<div class="gallery-grid">${STATE.galeriaTrabalhos.map(
          (t) => `
          <figure class="gallery-card">
            <div class="gallery-media">${imgTag({ src: t.img, alt: t.alt || t.titulo, w: 600, h: 400, sizes: "(min-width: 768px) 33vw, 100vw" })}</div>
            <figcaption><span>${esc(t.titulo)}</span><small>${esc(t.autor)}${t.descricao ? ` — ${esc(t.descricao)}` : ""}</small></figcaption>
          </figure>`
        ).join("")}</div>`
      : emptyState({
          icone: "fa-solid fa-paintbrush",
          titulo: "Este espaço é dos estudantes",
          texto: "Aqui vão aparecer desenhos, pinturas, músicas e outras produções feitas no campus. Quer mostrar o seu trabalho?",
          link: { href: "#contatos", rotulo: "Fale com o NAC" },
        });

  const noticiaDestaque = () => {
    const n = STATE.noticias.find((item) => item.destaque);
    if (!n) return "";
    const ev = STATE.eventos.find((e) => e.id === n.evento);
    const st = ev ? statusInfo(ev) : null;
    return `
      <article class="feature">
        ${n.img ? `<div class="feature-media">${imgTag({ src: n.img, alt: n.alt || "", w: 600, h: 400, sizes: "(min-width: 768px) 30vw, 100vw" })}</div>` : ""}
        <div class="feature-body">
          <div class="feature-tags">
            <span class="tag">${esc(n.rotulo)}</span>
            ${st ? `<span class="status status-${st.cls}">${st.label}</span>` : ""}
          </div>
          <h2 class="feature-title">${esc(n.titulo)}</h2>
          <p class="feature-text">${esc(n.texto)}</p>
          ${ev ? `<p><a class="text-link" href="#evento-${esc(ev.id)}">Ver detalhes do evento</a></p>` : ""}
        </div>
      </article>`;
  };

  const noticiasAvisos = () => {
    const avisos = STATE.noticias.filter((n) => !n.destaque);
    if (!avisos.length) return emptyState({ icone: "fa-regular fa-bell", titulo: "Nenhum aviso no momento", texto: "Quando houver comunicados do NAC, eles aparecem aqui." });
    return `<div class="notice-grid">${avisos
      .map(
        (n) => `
        <article class="card card-stack">
          <span class="tag tag-soft">${esc(n.rotulo)}</span>
          <h3 class="card-title">${esc(n.titulo)}</h3>
          <div class="callout"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><p>${esc(n.texto)}</p></div>
          ${n.evento ? `<p><a class="text-link" href="#evento-${esc(n.evento)}">Ver página do evento</a></p>` : ""}
        </article>`
      )
      .join("")}</div>`;
  };

  const inscricoes = () => {
    const abertas = STATE.eventos.filter((ev) => ev.inscricao?.url && eventState(ev) !== "passado");
    if (!abertas.length)
      return emptyState({
        icone: "fa-regular fa-pen-to-square",
        titulo: "Nenhuma inscrição aberta agora",
        texto: "Quando uma oficina ou evento abrir inscrições, o link aparece aqui e na página do evento.",
      });
    return `<ul class="agenda-list">${abertas
      .map(
        (ev) => `
        <li class="agenda-row">
          <span class="agenda-date date-${esc(ev.cor || "pink")}"><span class="agenda-day">${String(parseDate(ev.data)?.getDate() ?? "").padStart(2, "0")}</span><span class="agenda-month">${parseDate(ev.data) ? MESES[parseDate(ev.data).getMonth()] : ""}</span></span>
          <div class="agenda-info"><span class="agenda-name">${esc(ev.titulo)}</span><span class="agenda-type">${esc(ev.tipo)}</span></div>
          ${externalLink(ev.inscricao.url, "btn btn-primary", esc(ev.inscricao.rotulo || "Fazer inscrição"))}
        </li>`
      )
      .join("")}</ul>`;
  };

  const memoriaLinha = () => `
    <div class="timeline">
      ${STATE.memoria.map(
        (m) => `
        <article class="timeline-item">
          <span class="timeline-dot dot-${esc(m.cor)}-fill" aria-hidden="true"></span>
          <div class="timeline-card">
            <span class="year-badge badge-${esc(m.cor)}">${esc(m.ano)}</span>
            <h2 class="timeline-title">${esc(m.titulo)}</h2>
            <p class="timeline-text"><b>Resultados:</b> ${esc(m.texto)}</p>
          </div>
        </article>`
      ).join("")}
    </div>`;

  const emptyEvents = (txt) => ({ icone: "fa-regular fa-calendar", titulo: txt.titulo, texto: txt.texto });

  const slots = {
    "home-proximos": () =>
      eventList(upcomingEvents().slice(0, 3), emptyEvents({ titulo: "Sem eventos marcados agora", texto: "Novas datas serão divulgadas em breve. Enquanto isso, reveja o que já aconteceu na Memória." })),
    "agenda-proximos": () =>
      eventList(upcomingEvents(), emptyEvents({ titulo: "Sem eventos marcados agora", texto: "Novas datas serão divulgadas em breve pelos canais oficiais." })),
    "agenda-passados": () =>
      eventList(pastEvents(), emptyEvents({ titulo: "Ainda não há eventos realizados", texto: "Os eventos que já aconteceram ficam guardados aqui." })),
    "memoria-eventos": () =>
      eventList(pastEvents(), emptyEvents({ titulo: "Ainda não há registros", texto: "Depois de cada evento, os registros ficam guardados aqui." })),
    "memoria-linha": memoriaLinha,
    "canais-home": canaisHome,
    "canais-contato": canaisContato,
    "contato-form": contatoForm,
    projetos,
    "galeria-fotos": galeriaFotos,
    "galeria-videos": galeriaVideos,
    "galeria-trabalhos": galeriaTrabalhos,
    "noticias-destaque": noticiaDestaque,
    "noticias-avisos": noticiasAvisos,
    inscricoes,
  };

  const renderEvento = (ev) => {
    const st = statusInfo(ev);
    const state = eventState(ev);
    const cor = ev.cor || "pink";

    let inscricaoHtml;
    if (ev.inscricao?.url && state !== "passado") {
      inscricaoHtml = externalLink(ev.inscricao.url, "btn btn-primary", esc(ev.inscricao.rotulo || "Fazer inscrição"));
    } else if (state === "passado") {
      inscricaoHtml = "Encerradas";
    } else {
      inscricaoHtml = esc(ev.inscricao?.texto || "Informações em breve nos canais oficiais");
    }

    const registros = ev.fotos?.length
      ? `<div class="gallery-grid">${ev.fotos
          .map(
            (f) => `<figure class="gallery-card"><div class="gallery-media">${imgTag({ src: f.img, alt: f.alt || "", w: 600, h: 400, sizes: "(min-width: 768px) 33vw, 100vw" })}</div>${f.legenda ? `<figcaption><span>${esc(f.legenda)}</span></figcaption>` : ""}</figure>`
          )
          .join("")}</div>`
      : emptyState({
          icone: "fa-regular fa-images",
          titulo: state === "passado" ? "Os registros chegam em breve" : "Os registros ficam aqui depois do evento",
          texto: state === "passado" ? "As fotos e vídeos desta atividade serão publicados nesta página." : "Depois que o evento acontecer, as fotos e vídeos aparecem nesta página.",
        });

    return `
      <p><a class="back-link" href="#agenda"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Voltar para a agenda</a></p>
      <header class="event-head event-head-${esc(cor)}">
        <span class="status status-${st.cls}">${st.label}</span>
        <p class="event-type">${esc(ev.tipo)}</p>
        <h1 class="section-title" id="t-evento">${esc(ev.titulo)}</h1>
      </header>
      <dl class="facts">
        <div class="fact"><dt>Data</dt><dd>${esc(longDate(ev))}</dd></div>
        <div class="fact"><dt>Horário</dt><dd>${esc(ev.horario || "A confirmar")}</dd></div>
        <div class="fact"><dt>Local</dt><dd>${esc(ev.local || "A confirmar")}</dd></div>
        <div class="fact"><dt>Inscrição</dt><dd>${inscricaoHtml}</dd></div>
      </dl>
      <div class="card card-stack">
        <h2 class="card-heading">Sobre o evento</h2>
        <p class="about-text">${esc(ev.descricao)}</p>
      </div>
      <div class="block">
        <h2 class="block-title block-title-green"><i class="fa-regular fa-images" aria-hidden="true"></i> Registros da atividade</h2>
        ${registros}
      </div>`;
  };

  function renderAll() {
    document.querySelectorAll("[data-text]").forEach((el) => {
      const key = el.dataset.text;
      if (Object.prototype.hasOwnProperty.call(STATE.textos, key)) {
        el.textContent = STATE.textos[key];
      }
    });

    const heroImg = document.querySelector("[data-hero-img]");
    if (heroImg && STATE.textos.heroImg) {
      const safeSrc = safeUrl(STATE.textos.heroImg);
      if (safeSrc) {
        heroImg.src = safeSrc;
        if (safeSrc.includes("images.unsplash.com")) {
          const at = (w) => safeSrc.replace(/w=\d+/, `w=${w}`);
          heroImg.srcset = `${at(480)} 480w, ${at(800)} 800w`;
        } else {
          heroImg.removeAttribute("srcset");
        }
      }
    }

    Object.entries(slots).forEach(([name, render]) => {
      const el = document.querySelector(`[data-slot="${name}"]`);
      if (el) el.innerHTML = render();
    });

    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash.startsWith("evento-")) {
      const ev = STATE.eventos.find((item) => item.id === hash.slice("evento-".length));
      const box = document.getElementById("evento-conteudo");
      if (ev && box) box.innerHTML = renderEvento(ev);
    }
  }

  renderAll();

  /* ---------- Tamanho da fonte ---------- */

  const FONT = { min: 12, max: 22, step: 2, initial: 16 };
  const FONT_KEY = "nac-font-size";

  const readStored = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const store = (key, value) => {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      /* armazenamento indisponível: segue sem salvar */
    }
  };

  const storedFont = Number(readStored(FONT_KEY));
  let fontSize = storedFont >= FONT.min && storedFont <= FONT.max ? storedFont : FONT.initial;

  const applyFontSize = (value) => {
    fontSize = Math.min(FONT.max, Math.max(FONT.min, value));
    root.style.setProperty("--base-font-size", `${fontSize}px`);
    store(FONT_KEY, fontSize);
  };

  const fontActions = {
    inc: () => applyFontSize(fontSize + FONT.step),
    dec: () => applyFontSize(fontSize - FONT.step),
    reset: () => applyFontSize(FONT.initial),
  };

  document.querySelectorAll("[data-font-action]").forEach((button) => {
    button.addEventListener("click", () => fontActions[button.dataset.fontAction]?.());
  });

  applyFontSize(fontSize);

  /* ---------- Alto contraste ---------- */

  const CONTRAST_KEY = "nac-contrast";
  const contrastButton = document.querySelector("[data-contrast-toggle]");

  const applyContrast = (isHigh, save = true) => {
    root.dataset.contrast = isHigh ? "high" : "normal";
    contrastButton?.setAttribute("aria-pressed", String(isHigh));
    if (save) store(CONTRAST_KEY, isHigh ? "high" : "normal");
  };

  applyContrast(readStored(CONTRAST_KEY) === "high", false);
  contrastButton?.addEventListener("click", () => applyContrast(root.dataset.contrast !== "high"));

  /* ---------- Menu discreto de acessibilidade ---------- */

  const a11yMenu = document.querySelector(".a11y-menu");
  const a11yToggle = document.querySelector("[data-a11y-toggle]");
  const a11yPanel = document.getElementById("a11y-panel");

  const setA11yOpen = (isOpen) => {
    if (!a11yToggle || !a11yPanel) return;
    a11yPanel.hidden = !isOpen;
    a11yToggle.setAttribute("aria-expanded", String(isOpen));
  };

  a11yToggle?.addEventListener("click", () => setA11yOpen(a11yPanel.hidden));

  document.addEventListener("click", (event) => {
    if (a11yPanel && !a11yPanel.hidden && !a11yMenu?.contains(event.target)) {
      setA11yOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && a11yPanel && !a11yPanel.hidden) {
      setA11yOpen(false);
      a11yToggle?.focus();
    }
  });

  /* ---------- Menu no celular ---------- */

  const MOBILE_MENU_QUERY = "(max-width: 1099px)";
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksList = document.getElementById("nav-links");
  const mobileQuery = window.matchMedia(MOBILE_MENU_QUERY);

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !navLinksList) return;
    navLinksList.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
  };

  menuToggle?.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  mobileQuery.addEventListener("change", (event) => {
    if (!event.matches) setMenuOpen(false);
  });

  /* ---------- Navegação entre páginas ---------- */

  const main = document.getElementById("conteudo");
  const sections = Array.from(document.querySelectorAll(".tab-content"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  document.querySelector("[data-skip-link]")?.addEventListener("click", (event) => {
    event.preventDefault();
    main?.focus();
  });

  const getRoute = () => {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash.startsWith("evento-")) {
      const ev = STATE.eventos.find((item) => item.id === hash.slice("evento-".length));
      if (ev) return { sectionId: "evento", navId: "agenda", event: ev };
    }
    if (hash !== "evento" && sections.some((section) => section.id === hash)) {
      return { sectionId: hash, navId: hash };
    }
    return { sectionId: "home", navId: "home" };
  };

  const showTab = ({ moveFocus }) => {
    const route = getRoute();
    let activeSection = null;

    if (route.event) {
      document.getElementById("evento-conteudo").innerHTML = renderEvento(route.event);
    }

    sections.forEach((section) => {
      const isActive = section.id === route.sectionId;
      section.classList.toggle("active-tab", isActive);
      if (isActive) activeSection = section;
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${route.navId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const pageName = route.event ? route.event.titulo : TITULOS[route.sectionId];
    document.title = route.sectionId === "home" ? "NAC - Núcleo de Arte e Cultura | IFSULDEMINAS" : `${pageName} | NAC - IFSULDEMINAS`;

    window.scrollTo({ top: 0 });

    if (moveFocus && activeSection) {
      activeSection.focus({ preventScroll: true });
    }
  };

  navLinks.forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

  window.addEventListener("hashchange", () => showTab({ moveFocus: true }));
  showTab({ moveFocus: false });

  /* ---------- Galeria: filtros e vídeos ---------- */

  const filterButtons = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const panels = Array.from(document.querySelectorAll("[data-gallery-panel]"));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.galleryPanel !== button.dataset.galleryFilter;
      });
    });
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-video-index]");
    if (!button) return;
    const video = STATE.galeriaVideos[Number(button.dataset.videoIndex)];
    const media = button.closest(".gallery-media");
    if (!video || !media) return;

    if (video.youtubeId) {
      media.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}?autoplay=1&cc_load_policy=1&hl=pt-BR" title="${esc(video.titulo)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    } else if (video.src) {
      media.innerHTML = `<video controls autoplay preload="metadata"${video.poster ? ` poster="${esc(video.poster)}"` : ""}><source src="${esc(video.src)}">${video.legendas ? `<track kind="captions" srclang="pt-BR" label="Português" src="${esc(video.legendas)}" default>` : ""}Seu navegador não consegue reproduzir este vídeo.</video>`;
    }
    media.querySelector("iframe, video")?.focus();
  });

  /* ---------- Formulário de contato (abre o e-mail do usuário) ---------- */

  document.addEventListener("submit", (event) => {
    if (!event.target.matches("[data-contact-form]") || !STATE.site.email) return;
    event.preventDefault();
    const data = new FormData(event.target);
    const nome = String(data.get("nome") || "").trim();
    const mensagem = String(data.get("mensagem") || "").trim();
    const assunto = encodeURIComponent(`Contato pelo site do NAC - ${nome}`);
    const corpo = encodeURIComponent(`${mensagem}\n\n${nome}`);
    location.href = `mailto:${STATE.site.email}?subject=${assunto}&body=${corpo}`;
  });

  /* ---------- Painel Administrativo ---------- */

  const adminRoot = document.querySelector("[data-admin-root]");
  const adminTrigger = document.querySelector("[data-admin-trigger]");
  let activeAdminTab = "textos";
  let adminFeedback = "";
  let editingMemoriaIdx = null;

  const updateAdminNavButton = () => {
    if (!adminTrigger) return;
    const icon = adminTrigger.querySelector("i");
    const badge = adminTrigger.querySelector(".admin-nav-badge");
    adminTrigger.classList.toggle("is-admin", isAdmin);
    if (icon) icon.className = isAdmin ? "fa-solid fa-lock-open" : "fa-solid fa-lock";
    if (badge) badge.hidden = !isAdmin;
    adminTrigger.setAttribute("aria-label", isAdmin ? "Abrir painel administrativo" : "Acesso administrativo");
  };

  const readImageAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const openLoginModal = () => {
    if (!adminRoot) return;
    adminRoot.innerHTML = `
      <div class="admin-backdrop" data-admin-backdrop>
        <div class="admin-modal admin-modal-sm" role="dialog" aria-modal="true" aria-labelledby="admin-login-title">
          <div class="admin-modal-head">
            <h2 class="admin-modal-title" id="admin-login-title"><i class="fa-solid fa-lock" aria-hidden="true"></i> Acesso Administrativo</h2>
            <button type="button" class="admin-close" data-admin-close aria-label="Fechar"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
          </div>
          <div class="admin-body">
            <form class="admin-form" data-admin-login-form>
              <div class="admin-field">
                <label for="admin-pass-input">Senha de administrador</label>
                <input id="admin-pass-input" name="password" type="password" autocomplete="current-password" required>
              </div>
              <p class="admin-error" data-admin-login-error hidden>Senha incorreta.</p>
              <div class="admin-actions">
                <button type="submit" class="admin-btn"><i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i> Entrar</button>
                <button type="button" class="admin-btn admin-btn-secondary" data-admin-close>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      </div>`;
    adminRoot.querySelector("#admin-pass-input")?.focus();
  };

  const renderAdminTabContent = () => {
    if (activeAdminTab === "textos") {
      const t = STATE.textos;
      return `
        <form class="admin-form" data-admin-textos-form>
          <div class="admin-row-2">
            <div class="admin-field"><label for="at-heroTag">Etiqueta do destaque (Home)</label><input id="at-heroTag" name="heroTag" value="${esc(t.heroTag)}"></div>
            <div class="admin-field"><label for="at-heroBadge">Selo da foto (Home)</label><input id="at-heroBadge" name="heroBadge" value="${esc(t.heroBadge)}"></div>
          </div>
          <div class="admin-field"><label for="at-heroCaption">Legenda da foto (Home)</label><input id="at-heroCaption" name="heroCaption" value="${esc(t.heroCaption)}"></div>
          <div class="admin-field"><label for="at-heroText">Texto principal (Home)</label><textarea id="at-heroText" name="heroText" rows="2">${esc(t.heroText)}</textarea></div>
          <div class="admin-field"><label for="at-localEndereco">Endereço exibido no mapa</label><input id="at-localEndereco" name="localEndereco" value="${esc(t.localEndereco)}"></div>
          <div class="admin-field"><label for="at-sobreP1">Sobre o NAC — Parágrafo 1</label><textarea id="at-sobreP1" name="sobreP1" rows="2">${esc(t.sobreP1)}</textarea></div>
          <div class="admin-field"><label for="at-sobreP2">Sobre o NAC — Parágrafo 2</label><textarea id="at-sobreP2" name="sobreP2" rows="2">${esc(t.sobreP2)}</textarea></div>
          <div class="admin-field"><label for="at-footerCampus">Texto do rodapé</label><input id="at-footerCampus" name="footerCampus" value="${esc(t.footerCampus)}"></div>
          <div class="admin-actions"><button type="submit" class="admin-btn"><i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Salvar textos</button></div>
        </form>`;
    }

    if (activeAdminTab === "fotos") {
      return `
        <form class="admin-form" data-admin-heroimg-form>
          <h3 class="admin-section-title">Foto principal da Home</h3>
          <div class="admin-row-2">
            <div class="admin-field"><label for="af-heroImg">URL da imagem</label><input id="af-heroImg" name="heroImg" value="${esc(STATE.textos.heroImg)}"></div>
            <div class="admin-field"><label for="af-heroFile">Ou enviar arquivo do computador</label><input id="af-heroFile" name="heroFile" type="file" accept="image/*"></div>
          </div>
          <div class="admin-actions"><button type="submit" class="admin-btn"><i class="fa-solid fa-image" aria-hidden="true"></i> Atualizar foto da Home</button></div>
        </form>

        <div>
          <h3 class="admin-section-title">Fotos da Galeria (${STATE.galeriaFotos.length})</h3>
          <div class="admin-list">
            ${STATE.galeriaFotos.map((f, idx) => `
              <div class="admin-item">
                <div class="admin-item-info">
                  <img class="admin-thumb" src="${esc(safeUrl(f.img))}" alt="">
                  <div>
                    <div class="admin-item-title">${esc(f.emoji || "")} ${esc(f.titulo)}</div>
                    <div class="admin-item-sub">${esc(f.alt || "Sem texto alternativo")}</div>
                  </div>
                </div>
                <div class="admin-actions">
                  <button type="button" class="admin-btn admin-btn-secondary" data-edit-foto="${idx}"><i class="fa-solid fa-pen" aria-hidden="true"></i> Alterar</button>
                  <button type="button" class="admin-btn admin-btn-danger" data-del-foto="${idx}"><i class="fa-solid fa-trash" aria-hidden="true"></i> Excluir</button>
                </div>
              </div>`).join("") || `<p class="about-text">Nenhuma foto cadastrada.</p>`}
          </div>
        </div>

        <form class="admin-form" data-admin-addfoto-form>
          <h3 class="admin-section-title">Adicionar nova foto na Galeria</h3>
          <div class="admin-row-2">
            <div class="admin-field"><label for="af-titulo">Título</label><input id="af-titulo" name="titulo" required></div>
            <div class="admin-field"><label for="af-emoji">Emoji (opcional)</label><input id="af-emoji" name="emoji" placeholder="🎨"></div>
          </div>
          <div class="admin-row-2">
            <div class="admin-field"><label for="af-url">URL da imagem</label><input id="af-url" name="img" placeholder="https://..."></div>
            <div class="admin-field"><label for="af-file">Ou enviar arquivo do computador</label><input id="af-file" name="file" type="file" accept="image/*"></div>
          </div>
          <div class="admin-field"><label for="af-alt">Descrição da imagem (acessibilidade)</label><input id="af-alt" name="alt" required></div>
          <div class="admin-actions"><button type="submit" class="admin-btn"><i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar foto</button></div>
        </form>`;
    }

    if (activeAdminTab === "contatos") {
      const s = STATE.site;
      return `
        <form class="admin-form" data-admin-contatos-form>
          <h3 class="admin-section-title">Canais principais</h3>
          <div class="admin-row-2">
            <div class="admin-field"><label for="ac-igUser">Instagram (@usuário)</label><input id="ac-igUser" name="igUser" value="${esc(s.instagram?.usuario || "")}"></div>
            <div class="admin-field"><label for="ac-igUrl">Link do Instagram</label><input id="ac-igUrl" name="igUrl" value="${esc(s.instagram?.url || "")}"></div>
          </div>
          <div class="admin-row-2">
            <div class="admin-field"><label for="ac-ytName">Nome do canal no YouTube</label><input id="ac-ytName" name="ytName" value="${esc(s.youtube?.nome || "")}"></div>
            <div class="admin-field"><label for="ac-ytUrl">Link do YouTube</label><input id="ac-ytUrl" name="ytUrl" value="${esc(s.youtube?.url || "")}"></div>
          </div>
          <div class="admin-field"><label for="ac-email">E-mail de contato (ativa o formulário)</label><input id="ac-email" name="email" type="email" value="${esc(s.email || "")}"></div>
          <div class="admin-actions"><button type="submit" class="admin-btn"><i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Salvar canais</button></div>
        </form>

        <div>
          <h3 class="admin-section-title">Contatos adicionais (${(s.contatosExtras || []).length})</h3>
          <div class="admin-list">
            ${(s.contatosExtras || []).map((c, idx) => `
              <div class="admin-item">
                <div class="admin-item-info">
                  <div>
                    <div class="admin-item-title">${esc(c.rotulo)}</div>
                    <div class="admin-item-sub">${esc(c.valor)}${c.url ? ` • ${esc(c.url)}` : ""}</div>
                  </div>
                </div>
                <div class="admin-actions">
                  <button type="button" class="admin-btn admin-btn-danger" data-del-contato="${idx}"><i class="fa-solid fa-trash" aria-hidden="true"></i> Excluir</button>
                </div>
              </div>`).join("") || `<p class="about-text">Nenhum contato adicional cadastrado.</p>`}
          </div>
        </div>

        <form class="admin-form" data-admin-addcontato-form>
          <h3 class="admin-section-title">Adicionar novo contato</h3>
          <div class="admin-row-2">
            <div class="admin-field">
              <label for="ac-tipo">Tipo</label>
              <select id="ac-tipo" name="tipo">
                <option value="whatsapp">WhatsApp</option>
                <option value="telefone">Telefone</option>
                <option value="email">E-mail</option>
                <option value="site">Site</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div class="admin-field"><label for="ac-rotulo">Rótulo (ex.: WhatsApp)</label><input id="ac-rotulo" name="rotulo" required></div>
          </div>
          <div class="admin-row-2">
            <div class="admin-field"><label for="ac-valor">Texto exibido (ex.: (35) 99999-0000)</label><input id="ac-valor" name="valor" required></div>
            <div class="admin-field"><label for="ac-url">Link (opcional, ex.: https://wa.me/...)</label><input id="ac-url" name="url"></div>
          </div>
          <div class="admin-actions"><button type="submit" class="admin-btn"><i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar contato</button></div>
        </form>`;
    }

    if (activeAdminTab === "historia") {
      const editItem = editingMemoriaIdx !== null ? STATE.memoria[editingMemoriaIdx] : null;
      return `
        <div>
          <h3 class="admin-section-title">Marcos da História / Linha do Tempo (${STATE.memoria.length})</h3>
          <div class="admin-list">
            ${STATE.memoria.map((m, idx) => `
              <div class="admin-item">
                <div class="admin-item-info">
                  <div>
                    <div class="admin-item-title">${esc(m.ano)} — ${esc(m.titulo)}</div>
                    <div class="admin-item-sub">${esc(m.texto)}</div>
                  </div>
                </div>
                <div class="admin-actions">
                  <button type="button" class="admin-btn admin-btn-secondary" data-edit-memoria="${idx}"><i class="fa-solid fa-pen" aria-hidden="true"></i> Alterar</button>
                  <button type="button" class="admin-btn admin-btn-danger" data-del-memoria="${idx}"><i class="fa-solid fa-trash" aria-hidden="true"></i> Excluir</button>
                </div>
              </div>`).join("") || `<p class="about-text">Nenhum marco cadastrado na linha do tempo.</p>`}
          </div>
        </div>

        ${editItem ? `
        <form class="admin-form" data-admin-editmemoria-form>
          <h3 class="admin-section-title">Alterar marco selecionado</h3>
          <div class="admin-row-2">
            <div class="admin-field"><label for="am-edit-ano">Ano / Período</label><input id="am-edit-ano" name="ano" value="${esc(editItem.ano)}" required></div>
            <div class="admin-field">
              <label for="am-edit-cor">Cor</label>
              <select id="am-edit-cor" name="cor">
                <option value="pink"${editItem.cor === "pink" ? " selected" : ""}>Rosa</option>
                <option value="lime"${editItem.cor === "lime" ? " selected" : ""}>Lima</option>
                <option value="blue"${editItem.cor === "blue" ? " selected" : ""}>Azul</option>
                <option value="yellow"${editItem.cor === "yellow" ? " selected" : ""}>Amarelo</option>
                <option value="green"${editItem.cor === "green" ? " selected" : ""}>Verde</option>
              </select>
            </div>
          </div>
          <div class="admin-field"><label for="am-edit-titulo">Título do marco</label><input id="am-edit-titulo" name="titulo" value="${esc(editItem.titulo)}" required></div>
          <div class="admin-field"><label for="am-edit-texto">Descrição / Resultados</label><textarea id="am-edit-texto" name="texto" rows="2" required>${esc(editItem.texto)}</textarea></div>
          <div class="admin-actions">
            <button type="submit" class="admin-btn"><i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Salvar alteração</button>
            <button type="button" class="admin-btn admin-btn-secondary" data-cancel-edit-memoria>Cancelar</button>
          </div>
        </form>` : ""}

        <form class="admin-form" data-admin-addmemoria-form>
          <h3 class="admin-section-title">Adicionar novo marco na linha do tempo</h3>
          <div class="admin-row-2">
            <div class="admin-field"><label for="am-ano">Ano / Período (ex.: Ano 2026)</label><input id="am-ano" name="ano" required></div>
            <div class="admin-field">
              <label for="am-cor">Cor</label>
              <select id="am-cor" name="cor">
                <option value="pink">Rosa</option>
                <option value="lime">Lima</option>
                <option value="blue">Azul</option>
                <option value="yellow">Amarelo</option>
                <option value="green">Verde</option>
              </select>
            </div>
          </div>
          <div class="admin-field"><label for="am-titulo">Título do marco</label><input id="am-titulo" name="titulo" required></div>
          <div class="admin-field"><label for="am-texto">Descrição / Resultados</label><textarea id="am-texto" name="texto" rows="2" required></textarea></div>
          <div class="admin-actions"><button type="submit" class="admin-btn"><i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar marco</button></div>
        </form>`;
    }

    return `
      <div>
        <h3 class="admin-section-title">Eventos (${STATE.eventos.length})</h3>
        <div class="admin-list">
          ${STATE.eventos.map((ev, idx) => `
            <div class="admin-item">
              <div class="admin-item-info">
                <div>
                  <div class="admin-item-title">${esc(ev.titulo)}</div>
                  <div class="admin-item-sub">${esc(ev.tipo)} • ${esc(longDate(ev))}</div>
                </div>
              </div>
              <div class="admin-actions">
                <button type="button" class="admin-btn admin-btn-danger" data-del-evento="${idx}"><i class="fa-solid fa-trash" aria-hidden="true"></i> Excluir</button>
              </div>
            </div>`).join("") || `<p class="about-text">Nenhum evento cadastrado.</p>`}
        </div>
      </div>

      <form class="admin-form" data-admin-addevento-form>
        <h3 class="admin-section-title">Adicionar evento</h3>
        <div class="admin-row-2">
          <div class="admin-field"><label for="ae-titulo">Título</label><input id="ae-titulo" name="titulo" required></div>
          <div class="admin-field"><label for="ae-tipo">Categoria / Tipo</label><input id="ae-tipo" name="tipo" placeholder="Oficina de Teatro" required></div>
        </div>
        <div class="admin-row-2">
          <div class="admin-field"><label for="ae-data">Data (opcional)</label><input id="ae-data" name="data" type="date"></div>
          <div class="admin-field">
            <label for="ae-cor">Cor</label>
            <select id="ae-cor" name="cor">
              <option value="pink">Rosa</option>
              <option value="blue">Azul</option>
              <option value="green">Verde</option>
              <option value="lime">Lima</option>
              <option value="yellow">Amarelo</option>
            </select>
          </div>
        </div>
        <div class="admin-field"><label for="ae-desc">Descrição</label><textarea id="ae-desc" name="descricao" rows="2" required></textarea></div>
        <div class="admin-actions"><button type="submit" class="admin-btn"><i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar evento</button></div>
      </form>`;
  };

  const openAdminModal = () => {
    if (!adminRoot) return;
    const tabs = [
      { id: "textos", label: "Textos" },
      { id: "fotos", label: "Fotos" },
      { id: "contatos", label: "Contatos" },
      { id: "historia", label: "História" },
      { id: "eventos", label: "Eventos" },
    ];
    adminRoot.innerHTML = `
      <div class="admin-backdrop" data-admin-backdrop>
        <div class="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-panel-title">
          <div class="admin-modal-head">
            <h2 class="admin-modal-title" id="admin-panel-title"><i class="fa-solid fa-lock-open" aria-hidden="true"></i> Painel Administrativo</h2>
            <button type="button" class="admin-close" data-admin-close aria-label="Fechar"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
          </div>
          <div class="admin-tabs" role="tablist">
            ${tabs.map((t) => `<button type="button" class="admin-tab" role="tab" data-admin-tab="${t.id}" aria-selected="${activeAdminTab === t.id}">${t.label}</button>`).join("")}
          </div>
          <div class="admin-body">
            ${adminFeedback ? `<p class="admin-status">${esc(adminFeedback)}</p>` : ""}
            ${renderAdminTabContent()}
          </div>
          <div class="admin-footer">
            <div class="admin-actions">
              <button type="button" class="admin-btn admin-btn-secondary" data-admin-reset><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Restaurar padrão</button>
            </div>
            <div class="admin-actions">
              <button type="button" class="admin-btn admin-btn-danger" data-admin-logout><i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i> Sair do Admin</button>
            </div>
          </div>
        </div>
      </div>`;
  };

  const closeAdminModal = () => {
    if (adminRoot) adminRoot.innerHTML = "";
    adminFeedback = "";
  };

  updateAdminNavButton();

  adminTrigger?.addEventListener("click", () => {
    setMenuOpen(false);
    adminFeedback = "";
    if (isAdmin) {
      openAdminModal();
    } else {
      openLoginModal();
    }
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-admin-close]") || event.target.matches("[data-admin-backdrop]")) {
      closeAdminModal();
      return;
    }

    const tabBtn = event.target.closest("[data-admin-tab]");
    if (tabBtn) {
      activeAdminTab = tabBtn.dataset.adminTab;
      adminFeedback = "";
      openAdminModal();
      return;
    }

    const delFoto = event.target.closest("[data-del-foto]");
    if (delFoto) {
      STATE.galeriaFotos.splice(Number(delFoto.dataset.delFoto), 1);
      saveState();
      adminFeedback = "Foto excluída com sucesso.";
      openAdminModal();
      return;
    }

    const editFoto = event.target.closest("[data-edit-foto]");
    if (editFoto) {
      const idx = Number(editFoto.dataset.editFoto);
      const item = STATE.galeriaFotos[idx];
      if (!item) return;
      const novoTitulo = prompt("Novo título da foto:", item.titulo);
      if (novoTitulo === null) return;
      const novaUrl = prompt("Nova URL da imagem:", item.img);
      if (novaUrl === null) return;
      const novoAlt = prompt("Nova descrição (texto alternativo):", item.alt || "");
      if (novoAlt === null) return;
      item.titulo = novoTitulo.trim() || item.titulo;
      item.img = novaUrl.trim() || item.img;
      item.alt = novoAlt.trim();
      saveState();
      adminFeedback = "Foto atualizada.";
      openAdminModal();
      return;
    }

    const delContato = event.target.closest("[data-del-contato]");
    if (delContato) {
      STATE.site.contatosExtras.splice(Number(delContato.dataset.delContato), 1);
      saveState();
      adminFeedback = "Contato excluído.";
      openAdminModal();
      return;
    }

    const delMemoria = event.target.closest("[data-del-memoria]");
    if (delMemoria) {
      const idx = Number(delMemoria.dataset.delMemoria);
      STATE.memoria.splice(idx, 1);
      if (editingMemoriaIdx === idx) editingMemoriaIdx = null;
      else if (editingMemoriaIdx !== null && editingMemoriaIdx > idx) editingMemoriaIdx -= 1;
      saveState();
      adminFeedback = "Marco da história excluído.";
      openAdminModal();
      return;
    }

    const editMemoria = event.target.closest("[data-edit-memoria]");
    if (editMemoria) {
      editingMemoriaIdx = Number(editMemoria.dataset.editMemoria);
      adminFeedback = "";
      openAdminModal();
      return;
    }

    if (event.target.closest("[data-cancel-edit-memoria]")) {
      editingMemoriaIdx = null;
      openAdminModal();
      return;
    }

    const delEvento = event.target.closest("[data-del-evento]");
    if (delEvento) {
      STATE.eventos.splice(Number(delEvento.dataset.delEvento), 1);
      saveState();
      adminFeedback = "Evento excluído.";
      openAdminModal();
      return;
    }

    if (event.target.closest("[data-admin-reset]")) {
      if (!confirm("Restaurar todos os textos, fotos e contatos para o padrão original?")) return;
      try {
        localStorage.removeItem(ADMIN_STORAGE_KEY);
      } catch {
        /* ignore */
      }
      STATE = defaultState();
      renderAll();
      adminFeedback = "Conteúdo restaurado para o padrão original.";
      openAdminModal();
      return;
    }

    if (event.target.closest("[data-admin-logout]")) {
      isAdmin = false;
      try {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
      } catch {
        /* ignore */
      }
      updateAdminNavButton();
      closeAdminModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && adminRoot?.innerHTML.trim()) {
      closeAdminModal();
      adminTrigger?.focus();
    }
  });

  document.addEventListener("submit", async (event) => {
    if (event.target.matches("[data-admin-login-form]")) {
      event.preventDefault();
      const pass = new FormData(event.target).get("password");
      if (String(pass) === getAdminPass()) {
        isAdmin = true;
        try {
          sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
        } catch {
          /* ignore */
        }
        updateAdminNavButton();
        adminFeedback = "Modo administrador ativado.";
        openAdminModal();
      } else {
        const err = adminRoot?.querySelector("[data-admin-login-error]");
        if (err) err.hidden = false;
      }
      return;
    }

    if (event.target.matches("[data-admin-textos-form]")) {
      event.preventDefault();
      const fd = new FormData(event.target);
      ["heroTag", "heroBadge", "heroCaption", "heroText", "localEndereco", "sobreP1", "sobreP2", "footerCampus"].forEach((k) => {
        STATE.textos[k] = String(fd.get(k) ?? "").trim();
      });
      saveState();
      adminFeedback = "Textos atualizados com sucesso.";
      openAdminModal();
      return;
    }

    if (event.target.matches("[data-admin-heroimg-form]")) {
      event.preventDefault();
      const fd = new FormData(event.target);
      const file = fd.get("heroFile");
      let imgUrl = String(fd.get("heroImg") ?? "").trim();
      if (file && file.size > 0) {
        imgUrl = await readImageAsDataUrl(file);
      }
      if (imgUrl) {
        STATE.textos.heroImg = imgUrl;
        saveState();
        adminFeedback = "Foto principal atualizada.";
        openAdminModal();
      }
      return;
    }

    if (event.target.matches("[data-admin-addfoto-form]")) {
      event.preventDefault();
      const fd = new FormData(event.target);
      const file = fd.get("file");
      let imgUrl = String(fd.get("img") ?? "").trim();
      if (file && file.size > 0) {
        imgUrl = await readImageAsDataUrl(file);
      }
      if (!imgUrl) {
        alert("Informe uma URL ou selecione um arquivo de imagem.");
        return;
      }
      STATE.galeriaFotos.push({
        titulo: String(fd.get("titulo") ?? "").trim(),
        emoji: String(fd.get("emoji") ?? "").trim(),
        img: imgUrl,
        alt: String(fd.get("alt") ?? "").trim(),
      });
      saveState();
      adminFeedback = "Nova foto adicionada à galeria.";
      openAdminModal();
      return;
    }

    if (event.target.matches("[data-admin-contatos-form]")) {
      event.preventDefault();
      const fd = new FormData(event.target);
      STATE.site.instagram = {
        usuario: String(fd.get("igUser") ?? "").trim(),
        url: String(fd.get("igUrl") ?? "").trim(),
      };
      STATE.site.youtube = {
        nome: String(fd.get("ytName") ?? "").trim(),
        url: String(fd.get("ytUrl") ?? "").trim(),
      };
      STATE.site.email = String(fd.get("email") ?? "").trim();
      saveState();
      adminFeedback = "Canais de contato atualizados.";
      openAdminModal();
      return;
    }

    if (event.target.matches("[data-admin-addcontato-form]")) {
      event.preventDefault();
      const fd = new FormData(event.target);
      STATE.site.contatosExtras.push({
        tipo: String(fd.get("tipo") ?? "outro"),
        rotulo: String(fd.get("rotulo") ?? "").trim(),
        valor: String(fd.get("valor") ?? "").trim(),
        url: String(fd.get("url") ?? "").trim(),
      });
      saveState();
      adminFeedback = "Novo contato adicionado.";
      openAdminModal();
      return;
    }

    if (event.target.matches("[data-admin-editmemoria-form]") && editingMemoriaIdx !== null) {
      event.preventDefault();
      const fd = new FormData(event.target);
      const item = STATE.memoria[editingMemoriaIdx];
      if (item) {
        item.ano = String(fd.get("ano") ?? "").trim();
        item.cor = String(fd.get("cor") ?? "pink");
        item.titulo = String(fd.get("titulo") ?? "").trim();
        item.texto = String(fd.get("texto") ?? "").trim();
        saveState();
      }
      editingMemoriaIdx = null;
      adminFeedback = "Marco da história atualizado.";
      openAdminModal();
      return;
    }

    if (event.target.matches("[data-admin-addmemoria-form]")) {
      event.preventDefault();
      const fd = new FormData(event.target);
      STATE.memoria.push({
        ano: String(fd.get("ano") ?? "").trim(),
        cor: String(fd.get("cor") ?? "pink"),
        titulo: String(fd.get("titulo") ?? "").trim(),
        texto: String(fd.get("texto") ?? "").trim(),
      });
      saveState();
      adminFeedback = "Novo marco adicionado à história.";
      openAdminModal();
      return;
    }

    if (event.target.matches("[data-admin-addevento-form]")) {
      event.preventDefault();
      const fd = new FormData(event.target);
      const titulo = String(fd.get("titulo") ?? "").trim();
      const id = titulo.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36);
      const dataVal = String(fd.get("data") ?? "").trim();
      STATE.eventos.push({
        id,
        titulo,
        tipo: String(fd.get("tipo") ?? "").trim(),
        data: dataVal || null,
        dataTexto: dataVal ? "" : "A definir",
        horario: "",
        local: "",
        status: "",
        cor: String(fd.get("cor") ?? "pink"),
        descricao: String(fd.get("descricao") ?? "").trim(),
        inscricao: null,
        fotos: [],
      });
      saveState();
      adminFeedback = "Evento adicionado.";
      openAdminModal();
    }
  });
});
