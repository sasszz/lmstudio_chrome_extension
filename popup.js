// popup.js
let messages = document.getElementById('messages');
let input = document.getElementById('input');
let sendBtn = document.getElementById('send');

async function sendPrompt() {
    const prompt = input.value.trim();
    if (!prompt) return;

    // Add user message
    messages.innerHTML += `<div class="user">You: ${prompt}</div>`;
    messages.scrollTop = messages.scrollHeight;
    input.value = '';

    // Send to local Flask server (which forwards to LM Studio)
    try {
        const response = await fetch('http://localhost:8000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });

        const data = await response.json();

        if (data.error) {
            messages.innerHTML += `<div class="error">❌ Error: ${data.error}</div>`;
        } else {
            messages.innerHTML += `<div class="ai">Qwen: ${data.response}</div>`;
        }

    } catch (error) {
        messages.innerHTML += `<div class="error">❌ Could not reach local server. Is server.py running?</div>`;
    }

    messages.scrollTop = messages.scrollHeight;
}

// Handle Enter key
input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') sendPrompt();
});

// Send button
sendBtn.addEventListener('click', sendPrompt);