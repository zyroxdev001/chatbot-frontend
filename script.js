const chatBtn = document.getElementById("chatBtn");
const chatContainer = document.getElementById("chatContainer");
const closeChat = document.getElementById("closeChat");
const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatBody = document.getElementById("chatBody");
const typing = document.getElementById("typing");

// Open Chat
chatBtn.addEventListener("click", () => {
    chatContainer.style.display = "flex";
    chatBtn.style.display = "none";
    messageInput.focus();
});

// Close Chat
closeChat.addEventListener("click", () => {
    chatContainer.style.display = "none";
    chatBtn.style.display = "block";
});

// Send Button
sendBtn.addEventListener("click", sendMessage);

// Enter Key
messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

async function sendMessage() { 

    const message = messageInput.value.trim();

    if (message === "") return;

    addUserMessage(message);

    messageInput.value = "";

    typing.style.display = "block";

    chatBody.scrollTop = chatBody.scrollHeight;
 
    try {

    const response = await fetch("https://chatbot-backend-snoh.onrender.com/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const data = await response.json();

    typing.style.display = "none";

    addBotMessage(data.reply);

} catch (error) {

    typing.style.display = "none";

    addBotMessage("Server Error");

}

}

function addUserMessage(text) {

    const div = document.createElement("div");

    div.className = "user-message";

    div.textContent = text;

    chatBody.appendChild(div);

    chatBody.scrollTop = chatBody.scrollHeight;

    localStorage.setItem("chatHistory", chatBody.innerHTML);

}

function addBotMessage(text) {

    const div = document.createElement("div");

    div.className = "bot-message";

    div.textContent = text;

    chatBody.appendChild(div);

    chatBody.scrollTop = chatBody.scrollHeight;

    localStorage.setItem("chatHistory", chatBody.innerHTML);

}
window.addEventListener("load", () => {

    const chatHistory = localStorage.getItem("chatHistory");
    if (chatHistory) {
        chatBody.innerHTML = chatHistory;
    }
});