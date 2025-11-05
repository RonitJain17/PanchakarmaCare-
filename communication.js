let selectedPatient = null;

function selectPatient(name) {
  selectedPatient = name;
  document.getElementById("chatWith").textContent = "Chat with " + name;
  document.getElementById("messageInput").disabled = false;
  document.getElementById("sendBtn").disabled = false;

  const chatBox = document.getElementById("chatBox");
  chatBox.innerHTML = `<p class="system-msg">You are now chatting with ${name}.</p>`;
}

document.getElementById("sendBtn").addEventListener("click", () => {
  const input = document.getElementById("messageInput");
  const message = input.value.trim();
  if (message === "") return;

  const chatBox = document.getElementById("chatBox");
  const msgDiv = document.createElement("div");
  msgDiv.className = "chat-msg";
  msgDiv.textContent = message;
  chatBox.appendChild(msgDiv);

  setTimeout(() => {
    const reply = document.createElement("div");
    reply.className = "chat-reply";
    reply.textContent = `${selectedPatient} received your message.`;
    chatBox.appendChild(reply);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
});
