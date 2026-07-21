// ===========================
// Active Navbar
// ===========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ===========================
// Typing Effect
// ===========================

const text = [
    "Web Developer",
    "Java Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

const typingElement = document.querySelector(".home-text h2");

function type() {

    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    typingElement.textContent = letter;

    if (letter.length === currentText.length) {

        setTimeout(() => {

            erase();

        }, 1200);

    } else {

        setTimeout(type, 120);

    }

}

function erase() {

    letter = currentText.slice(0, --index);

    typingElement.textContent = letter;

    if (letter.length === 0) {

        count++;

        setTimeout(type, 300);

    } else {

        setTimeout(erase, 60);

    }

}

type();


// ===========================
// Scroll Reveal Animation
// ===========================

const revealElements = document.querySelectorAll(
    ".skill-box,.project-card,.about-card,.contact-card,.certificate-list a"
);

function reveal() {

    revealElements.forEach(item => {

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0px)";

        }

    });

}

revealElements.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = ".8s";

});

window.addEventListener("scroll", reveal);

reveal();


// ===========================
// Navbar Shadow
// ===========================

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        nav.style.boxShadow = "0 8px 20px rgba(0,0,0,.15)";

    } else {

        nav.style.boxShadow = "0 3px 12px rgba(0,0,0,.08)";

    }

});


// ===========================
// Scroll To Top Button
// ===========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.right = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#2563eb";
topBtn.style.color = "white";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
topBtn.style.transition = ".3s";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};