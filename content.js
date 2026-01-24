(function () {

  // 🔹 Standaard instellingen
  const DEFAULT_SETTINGS = {
    aiButtonColor: "#5b5fc7",
    sendButtonColor: "#5b5fc7",
    popupBgColor: "#ffffff",
    popupBorderRadius: 12,
    textSize: 14,
    buttonOpacity: 1,
    inputBorderRadius: 8,
    theme: "light"
  };

  // 🔹 Settings laden
  function getSettings() {
    const saved = localStorage.getItem("mistral-settings");
    try {
      const parsed = saved ? JSON.parse(saved) : {};
      return { ...DEFAULT_SETTINGS, ...parsed };
    } catch (e) {
      console.error("Error parsing settings:", e);
      localStorage.removeItem("mistral-settings");
      return DEFAULT_SETTINGS;
    }
  }

  // 🔹 Settings opslaan
  function saveSettings(settings) {
    localStorage.setItem("mistral-settings", JSON.stringify(settings));
    applySettings(settings);
  }

  // 🔹 Instellingen toepassen
  function applySettings(settings) {
    const btn = document.getElementById("mistral-ai-btn");
    if (btn) {
      btn.style.background = settings.aiButtonColor;
      btn.style.opacity = settings.buttonOpacity;
      btn.style.fontSize = settings.textSize + "px";
    }

    const sendBtn = document.getElementById("mistral-send");
    if (sendBtn) {
      sendBtn.style.background = settings.sendButtonColor;
      sendBtn.style.opacity = settings.buttonOpacity;
      sendBtn.style.borderRadius = settings.inputBorderRadius + "px";
      sendBtn.style.fontSize = settings.textSize + "px";
    }

    const box = document.querySelector(".mistral-box");
    if (box) {
      box.style.borderRadius = settings.popupBorderRadius + "px";
    }

    const input = document.getElementById("mistral-input");
    if (input) {
      input.style.fontSize = settings.textSize + "px";
      input.style.borderRadius = settings.inputBorderRadius + "px";
    }
  }

  // 🔹 Dark mode detectie en instelling
  function initDarkMode() {
    const settings = getSettings();
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const savedTheme = localStorage.getItem("mistral-theme");
    const theme = savedTheme || (prefersDark ? "dark" : "light");
    
    document.documentElement.setAttribute("data-theme", theme);
    settings.theme = theme;
  }

  function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("mistral-theme", newTheme);

    const settings = getSettings();
    settings.theme = newTheme;
    localStorage.setItem("mistral-settings", JSON.stringify(settings));
  }

  function findTopNav() {
    const selectors = [
      "#topnav",
      ".topnav",
      ".app-header",
      "[role='navigation']",
      "header",
      "nav"
    ];
    
    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element && element.offsetParent !== null) {
        return element;
      }
    }
    return null;
  }

  function injectButton() {
    const topnav = findTopNav();
    if (!topnav) {
      setTimeout(injectButton, 500);
      return;
    }

    if (document.getElementById("mistral-ai-btn")) return;

    try {
      const settings = getSettings();
      const btn = document.createElement("button");
      btn.id = "mistral-ai-btn";
      btn.innerHTML = `<span></span><span>AI Assistent</span>`;
      btn.title = "Vraag Mistral AI";
      btn.style.background = settings.aiButtonColor;
      btn.style.opacity = settings.buttonOpacity;
      btn.style.fontSize = settings.textSize + "px";

      btn.onclick = openOverlay;

      topnav.appendChild(btn);
      console.log("✅ AI Assistent knop geïnjecteerd");
    } catch (e) {
      console.error("❌ Error bij injecteren knop:", e);
    }
  }

  function openSettings(event) {
    event.stopPropagation();
    const menu = document.getElementById("mistral-settings-menu");
    menu.classList.toggle("show");
  }

  function closeSettings() {
    const menu = document.getElementById("mistral-settings-menu");
    menu.classList.remove("show");
  }

  function openOverlay() {
    if (document.getElementById("mistral-overlay")) return;

    const settings = getSettings();
    const overlay = document.createElement("div");
    overlay.id = "mistral-overlay";
    overlay.innerHTML = `
      <div class="mistral-box">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; min-height: 32px;">
          <h2 style="margin: 0;">Smartschool AI</h2>
          <div class="mistral-top-buttons">
            <button id="mistral-theme-toggle" class="mistral-icon-btn" title="Toggle dark mode">🌙</button>
            <button id="mistral-settings-btn" class="mistral-icon-btn" title="Instellingen">⚙️</button>
            <button id="mistral-close" class="mistral-icon-btn" title="Sluiten">✖</button>
          </div>
        </div>

        <div id="mistral-settings-menu">
          <div class="settings-header">⚙️ Instellingen</div>
          
          <div class="settings-section">
            <div class="section-title">🎨 Kleuren</div>
            <div class="setting-group">
              <label>AI Knop</label>
              <div class="color-input-group">
                <input type="color" id="setting-ai-button-color" value="${settings.aiButtonColor}">
                <span class="color-value">${settings.aiButtonColor}</span>
              </div>
            </div>

            <div class="setting-group">
              <label>Vraag AI Knop</label>
              <div class="color-input-group">
                <input type="color" id="setting-send-button-color" value="${settings.sendButtonColor}">
                <span class="color-value">${settings.sendButtonColor}</span>
              </div>
            </div>
          </div>

          <div class="settings-section">
            <div class="section-title">✏️ Tekst</div>
            <div class="setting-group">
              <label>Lettergrootte</label>
              <div class="range-group">
                <input type="range" id="setting-text-size" min="12" max="16" value="${settings.textSize}">
                <span class="value-display">${settings.textSize}px</span>
              </div>
            </div>
          </div>

          <div class="settings-section">
            <div class="section-title">🎯 Afronding</div>
            <div class="setting-group">
              <label>Popup hoeken</label>
              <div class="range-group">
                <input type="range" id="setting-border-radius" min="0" max="20" value="${settings.popupBorderRadius}">
                <span class="value-display">${settings.popupBorderRadius}px</span>
              </div>
            </div>

            <div class="setting-group">
              <label>Input hoeken</label>
              <div class="range-group">
                <input type="range" id="setting-input-border-radius" min="0" max="15" value="${settings.inputBorderRadius}">
                <span class="value-display">${settings.inputBorderRadius}px</span>
              </div>
            </div>
          </div>

          <div class="settings-section">
            <div class="section-title">👁️ Zichtbaarheid</div>
            <div class="setting-group">
              <label>Knop transparantie</label>
              <div class="range-group">
                <input type="range" id="setting-button-opacity" min="0.3" max="1" step="0.1" value="${settings.buttonOpacity}">
                <span class="value-display">${Math.round(settings.buttonOpacity * 100)}%</span>
              </div>
            </div>
          </div>

          <button class="reset-btn" id="reset-settings">↻ Alles resetten</button>
        </div>

        <textarea
          id="mistral-input"
          placeholder="Typ hier je vraag..."
        ></textarea>

        <button id="mistral-send">Vraag AI</button>

        <pre id="mistral-output"></pre>
      </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById("mistral-close").onclick = () => overlay.remove();
    document.getElementById("mistral-theme-toggle").onclick = toggleDarkMode;
    document.getElementById("mistral-settings-btn").onclick = openSettings;

    // Settings event listeners
    document.getElementById("setting-ai-button-color").onchange = (e) => {
      settings.aiButtonColor = e.target.value;
      document.querySelector('span[for="setting-ai-button-color"]')?.parentElement.querySelector('.color-value').textContent = e.target.value;
      saveSettings(settings);
      updateButtonPreview();
    };

    document.getElementById("setting-send-button-color").onchange = (e) => {
      settings.sendButtonColor = e.target.value;
      document.querySelector('span[for="setting-send-button-color"]')?.parentElement.querySelector('.color-value').textContent = e.target.value;
      saveSettings(settings);
      updateButtonPreview();
    };

    document.getElementById("setting-button-opacity").oninput = (e) => {
      settings.buttonOpacity = parseFloat(e.target.value);
      e.target.parentElement.querySelector(".value-display").innerText = Math.round(settings.buttonOpacity * 100) + "%";
      saveSettings(settings);
      updateButtonPreview();
    };

    document.getElementById("setting-text-size").oninput = (e) => {
      settings.textSize = parseInt(e.target.value);
      e.target.parentElement.querySelector(".value-display").innerText = settings.textSize + "px";
      saveSettings(settings);
      updateButtonPreview();
    };

    document.getElementById("setting-border-radius").oninput = (e) => {
      settings.popupBorderRadius = parseInt(e.target.value);
      e.target.parentElement.querySelector(".value-display").innerText = settings.popupBorderRadius + "px";
      document.querySelector(".mistral-box").style.borderRadius = settings.popupBorderRadius + "px";
      saveSettings(settings);
    };

    document.getElementById("setting-input-border-radius").oninput = (e) => {
      settings.inputBorderRadius = parseInt(e.target.value);
      e.target.parentElement.querySelector(".value-display").innerText = settings.inputBorderRadius + "px";
      document.getElementById("mistral-input").style.borderRadius = settings.inputBorderRadius + "px";
      document.getElementById("mistral-send").style.borderRadius = settings.inputBorderRadius + "px";
      saveSettings(settings);
    };

    document.getElementById("reset-settings").onclick = () => {
      const defaultSettings = { ...DEFAULT_SETTINGS, theme: settings.theme };
      saveSettings(defaultSettings);
      location.reload();
    };

    function updateButtonPreview() {
      const sendBtn = document.getElementById("mistral-send");
      if (sendBtn) {
        sendBtn.style.background = settings.sendButtonColor;
        sendBtn.style.opacity = settings.buttonOpacity;
        sendBtn.style.borderRadius = settings.inputBorderRadius + "px";
        sendBtn.style.fontSize = settings.textSize + "px";
      }

      const input = document.getElementById("mistral-input");
      if (input) {
        input.style.borderRadius = settings.inputBorderRadius + "px";
        input.style.fontSize = settings.textSize + "px";
      }

      const btn = document.getElementById("mistral-ai-btn");
      if (btn) {
        btn.style.background = settings.aiButtonColor;
        btn.style.opacity = settings.buttonOpacity;
        btn.style.fontSize = settings.textSize + "px";
      }
    }

    // Close settings when clicking outside
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeSettings();
    });

    document.getElementById("mistral-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        document.getElementById("mistral-send").click();
      }
    });

    const sendBtn = document.getElementById("mistral-send");
    sendBtn.style.background = settings.sendButtonColor;
    sendBtn.style.opacity = settings.buttonOpacity;
    sendBtn.style.borderRadius = settings.inputBorderRadius + "px";
    sendBtn.style.fontSize = settings.textSize + "px";

    sendBtn.onclick = () => {
      const text = document.getElementById("mistral-input").value.trim();
      if (!text) return;

      document.getElementById("mistral-output").innerText =
        "AI denkt na...";

      chrome.runtime.sendMessage(
        { type: "MISTRAL_REQUEST", text },
        (response) => {
          document.getElementById("mistral-output").innerText =
            response?.answer || "❌ Geen antwoord";
        }
      );
    };
  }

  injectButton();
  initDarkMode();
})();
