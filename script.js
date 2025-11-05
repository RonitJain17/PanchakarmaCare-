const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const input = document.getElementById("reminderInput");
const reminderList = document.getElementById("reminderList");

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") {
    alert("Please enter a reminder!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    ${text}
    <button class="deleteBtn">X</button>
  `;

  reminderList.appendChild(li);
  input.value = "";

  li.querySelector(".deleteBtn").addEventListener("click", () => {
    li.remove();
  });
});

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    reminderList.innerHTML = "";
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}


window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (!header) return;
  header.style.backgroundColor = window.scrollY > 50 ? "#9edb92" : "#c9f2c1";
});


function toggleTherapy(card) {
  if (!card) return;
  const allCards = document.querySelectorAll(".therapy-card");
  const isActive = card.classList.contains("active");

  allCards.forEach(c => c.classList.remove("active"));

  if (!isActive) card.classList.add("active");
}

window.toggleTherapy = toggleTherapy;

document.addEventListener("DOMContentLoaded", () => {
  const allCards = document.querySelectorAll(".therapy-card");
  allCards.forEach(card => {
    card.addEventListener("click", () => toggleTherapy(card));
  });
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !message) {
      formMessage.textContent = "Please fill in all fields.";
      formMessage.style.color = "red";
      return;
    }

    formMessage.textContent = "✅ Thank you, " + name + "! We’ll get back to you soon.";
    formMessage.style.color = "#2e7d32";
    contactForm.reset();
  });
}
