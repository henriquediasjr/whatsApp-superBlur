const DEFAULTS = {
  enabled: true,
  messages: true,
  chatlist: true,
  names: true,
  media: true,
  compose: true,
  reveal: true,
  ultra: false,
  blurOnWindowBlur: false,
  intensity: 8,
  composeIntensity: 8,
};

const root = document.documentElement;

function apply(s) {
  root.classList.toggle("wap-on", s.enabled);
  root.classList.toggle("wap-messages", s.messages);
  root.classList.toggle("wap-chatlist", s.chatlist);
  root.classList.toggle("wap-names", s.names);
  root.classList.toggle("wap-media", s.media);
  root.classList.toggle("wap-compose", s.compose);
  root.classList.toggle("wap-reveal", s.reveal);
  root.classList.toggle("wap-ultra", s.ultra);
  root.style.setProperty("--wap-blur", `${s.intensity}px`);
  root.style.setProperty("--wap-blur-compose", `${s.composeIntensity}px`);
  if (!s.blurOnWindowBlur) root.classList.remove("wap-blurred-window");
}

async function load() {
  try {
    const stored = await chrome.storage.sync.get(DEFAULTS);
    apply({ ...DEFAULTS, ...stored });
  } catch (err) {
    console.error("Privacidade WhatsApp: falha ao carregar configurações", err);
  }
}

chrome.storage.onChanged.addListener(async (_changes, area) => {
  if (area === "sync" && chrome.runtime?.id) await load();
});

window.addEventListener("blur", async () => {
  if (!chrome.runtime?.id) return;
  try {
    const { blurOnWindowBlur } = await chrome.storage.sync.get({ blurOnWindowBlur: false });
    if (blurOnWindowBlur) root.classList.add("wap-blurred-window");
  } catch {
    // Contexto invalidado após recarregar a extensão; a aba precisa ser recarregada
  }
});
window.addEventListener("focus", () => root.classList.remove("wap-blurred-window"));

load();
