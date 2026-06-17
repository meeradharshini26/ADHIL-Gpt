// Input field-la enter key amukkuna auto-ah send aagurathuku
document.getElementById("user-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

async function sendMessage() {
    let input = document.getElementById("user-input");
    let button = document.getElementById("send-btn"); // Send button element (optional)
    let message = input.value.trim();

    // Message empty-ah iruntha send panna koodathu
    if (!message) return;

    let chatBox = document.getElementById("chat-box");

    // UX Optimization: Request process aagum pothu user thirumba thirumba type/click panna koodathu
    input.disabled = true;
    if (button) button.disabled = true;

    // 1. User text-ah chat screen-la safe-ah append panrom
    chatBox.insertAdjacentHTML('beforeend', `<div class="message user">${message}</div>`);
    input.value = ""; 
    chatBox.scrollTop = chatBox.scrollHeight; // Box down-ku automatic-ah scroll aagum

    try {
        // 2. Node.js Backend API-ku request anuprom (Unga Render live URL-ah check pannikonga)
        const response = await fetch("https://my-chatbot-m1n3.onrender.com/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        // Response ok-ah illana error handle pannuvom
        if (!response.ok) {
            throw new Error(`Server status error: ${response.status}`);
        }

        const data = await response.json();
        
        // 3. Gemini sonna bathilai safe-ah chat screen-la add panrom
        chatBox.insertAdjacentHTML('beforeend', `<div class="message bot">${data.reply}</div>`);

    } catch (error) {
        console.error("Fetch Error:", error);
        // Server connect aagalana red color error message alert kaatum
        chatBox.insertAdjacentHTML('beforeend', `
            <div class="message bot" style="color: #ff6b6b; background-color: #3a1f1f; padding: 10px; border-radius: 5px; margin: 5px 0;">
                Error: Server kooda connect aagala! (Backend code Render-la fully LIVE-ah irukanu check pannunga)
            </div>
        `);
    } finally {
        // Response vanthalu illa error vanthalu... next text box-ah open panni focus panrom
        input.disabled = false;
        if (button) button.disabled = false;
        input.focus(); 
        
        // Final scroll adjust to the latest message
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}