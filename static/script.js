const button = document.querySelector("button");

button.onclick = async function () {

    let input = document.getElementById("user-input");
    let chat = document.getElementById("chat-box");

    let message = input.value;

    if (message.trim() === "") return;

    // User Message
    chat.innerHTML += `
    <div class="user">
        ${message}
        <br>
        <small>${new Date().toLocaleTimeString()}</small>
    </div>
    `;

    input.value = "";

    // AI Thinking
    chat.innerHTML += `
    <div class="bot" id="loading">
        🤖 AI is thinking...
    </div>
    `;

    chat.scrollTop = chat.scrollHeight;

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        // Remove loading message
        document.getElementById("loading").remove();

        // AI Reply
        chat.innerHTML += `
        <div class="bot">
            ${data.reply}
            <br>
            <small>${new Date().toLocaleTimeString()}</small>
        </div>
        `;

    } catch (error) {

        const loading = document.getElementById("loading");
        if (loading) loading.remove();

        chat.innerHTML += `
        <div class="bot">
            ❌ Unable to connect to AI.
        </div>
        `;
    }

    chat.scrollTop = chat.scrollHeight;
};

// Press Enter to Send
document.getElementById("user-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        button.click();
    }
});