chrome.action.onClicked.addListener((tab) => {
    if (!tab.url || !tab.url.startsWith("http")) return;

    chrome.tabs.sendMessage(tab.id, { action: "openMenu" }, () => {
        if (chrome.runtime.lastError) {
            chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: () => {
                    const ui = document.getElementById('weather-ui');
                    if (ui) {
                        ui.style.display = (ui.style.display === 'none' || ui.style.display === '') ? 'flex' : 'none';
                    }
                }
            });
        }
    });
});