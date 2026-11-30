const DEFAULTS = {
  enabled: true,
  messages: true,
  chatlist: true,
  names: true,
  media: true,
  reveal: true,
  ultra: false,
  blurOnWindowBlur: false,
  intensity: 8,
};

async function init() {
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
