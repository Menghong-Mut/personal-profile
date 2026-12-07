function setGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.getElementById("greeting-text");

    if (hour < 12) {
        greetingEl.textContent = "☀️ Good Morning — Portfolio";
    } else if (hour < 18) {
        greetingEl.textContent = "🌤️ Good Afternoon — Portfolio";
    } else {
        greetingEl.textContent = "🌙 Good Evening — Portfolio";
    }
}

const skillsData = [
    { name: "HTML5", type: "tech" },
    { name: "CSS3", type: "tech" },
    { name: "JavaScript (Basics)", type: "tech" },
    { name: "C & C++", type: "tech" },
    { name: "Git & GitHub", type: "tech" },
    { name: "VS Code", type: "tech" },
    { name: "Problem Solving", type: "soft" },
    { name: "Self-Learning", type: "soft" },
    { name: "Teamwork", type: "soft" }
];

function renderSkills(selectedType) {
    const listEl = document.getElementById("skills-list");
    listEl.innerHTML = "";

    for (let i = 0; i < skillsData.length; i++) {
        const item = skillsData[i];
        if (selectedType === "all" || item.type === selectedType) {
            const li = document.createElement("li");
            li.className = "skill-tag";
            li.textContent = item.name;
            listEl.appendChild(li);
        }
    }
}

function filterSkills() {
    const filterValue = document.getElementById("skill-filter").value;
    renderSkills(filterValue);
}

const themeToggleBtn = document.getElementById("theme-toggle");
themeToggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (e) {
    const msgValue = document.getElementById("message").value.trim();
    if (msgValue.length < 10) {
        e.preventDefault();
        formStatus.style.color = "crimson";
        formStatus.textContent = "Please enter at least 10 characters in your message.";
    } else {
        formStatus.style.color = "forestgreen";
        formStatus.textContent = "Validating and sending your message...";
    }
});

setGreeting();
renderSkills("all");