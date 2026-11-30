chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "toggle-privacy") return;
  try {
    const { enabled = true } = await chrome.storage.sync.get("enabled");
    await chrome.storage.sync.set({ enabled: !enabled });
    await chrome.action.setBadgeText({ text: enabled ? "OFF" : "" });
  } catch (err) {
    console.error("Falha ao alternar privacidade", err);
  }
});

chrome.runtime.onStartup.addListener(async () => {
  const { enabled = true } = await chrome.storage.sync.get("enabled");
  await chrome.action.setBadgeText({ text: enabled ? "" : "OFF" });
});
