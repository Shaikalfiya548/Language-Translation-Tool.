
async function translateText() {

    const input = document.getElementById("inputText").value.trim();
    const source = document.getElementById("sourceLanguage").value;
    const target = document.getElementById("targetLanguage").value;
    const output = document.getElementById("outputText");
    const status = document.getElementById("status");
    const button = document.getElementById("translateBtn");

    if (input === "") {
        status.textContent = "Please enter some text!";
        return;
    }

    if (source === target) {
        output.value = input;
        status.textContent = "Both languages are the same.";
        return;
    }

    // MyMemory accepts up to 500 UTF-8 bytes per request
    if (new TextEncoder().encode(input).length > 500) {
        status.textContent = "Please enter shorter text (maximum 500 bytes).";
        return;
    }

    button.disabled = true;
    button.textContent = "Translating...";
    status.textContent = "Please wait...";

    try {
        const params = new URLSearchParams({
            q: input,
            langpair: `${source}|${target}`,
            mt: "1"
        });

        const response = await fetch(
            `https://api.mymemory.translated.net/get?${params}`
        );

        if (!response.ok) {
            throw new Error("API request failed.");
        }

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed.");
        }

        output.value = data.responseData.translatedText;
        status.textContent = "Translation completed successfully!";

    } catch (error) {
        status.textContent = "Error: " + error.message;
    } finally {
        button.disabled = false;
        button.textContent = "Translate";
    }
}

function copyText() {
    const output = document.getElementById("outputText");

    if (!output.value) {
        alert("No translated text to copy!");
        return;
    }

    navigator.clipboard.writeText(output.value)
        .then(() => alert("Text copied successfully!"))
        .catch(() => alert("Unable to copy text."));
}

function speakText() {
    const text = document.getElementById("outputText").value;
    const language = document.getElementById("targetLanguage").value;

    if (!text) {
        alert("Please translate some text first!");
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = language;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}
