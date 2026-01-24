const MISTRAL_API_KEY = "dbINHwLyxG8zWBkOn8wkGJAUb5AVBQCe";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "MISTRAL_REQUEST") {
    fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${MISTRAL_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "mistral-small",
        messages: [
          {
            role: "user",
            content: message.text
          }
        ]
      })
    })
      .then(res => res.json())
      .then(data => {
        sendResponse({
          answer: data.choices?.[0]?.message?.content || "Geen antwoord"
        });
      })
      .catch(err => {
        sendResponse({ answer: "API fout: " + err.message });
      });

    return true; // async
  }
});
