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

async function init() {
  for (const el of document.querySelectorAll("[data-i18n]")) {
    el.textContent = chrome.i18n.getMessage(el.dataset.i18n);
  }
  document.documentElement.lang = chrome.i18n.getUILanguage();
  document.documentElement.dir = chrome.i18n.getMessage("@@bidi_dir");
  const settings = await chrome.storage.sync.get(DEFAULTS);
  for (const input of document.querySelectorAll("[data-key]")) {
    const key = input.dataset.key;
    if (input.type === "checkbox") input.checked = settings[key];
    else input.value = settings[key];

    input.addEventListener("input", async () => {
      const value = input.type === "checkbox" ? input.checked : Number(input.value);
      try {
        await chrome.storage.sync.set({ [key]: value });
        if (key === "enabled") await chrome.action.setBadgeText({ text: value ? "" : "OFF" });
      } catch (err) {
        console.error("Falha ao salvar", err);
      }
    });
  }
}

init();
