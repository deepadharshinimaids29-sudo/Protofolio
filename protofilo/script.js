// =========================
// DEEPA DHARSHINI PORTFOLIO
// script.js
// =========================

// Typing Animation

const texts = [
    "AI & DS Student",
    "Web Developer",
    "Python Programmer",
    "Tech Enthusiast",
    "Future AI Engineer"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentText = texts[textIndex];
    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    if (isDeleting) {
        typingElement.textContent =
            currentText.substring(0, charIndex--);
    } else {
        typingElement.textContent =
            currentText.substring(0, charIndex++);
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length + 1) {
        speed = 1500;
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex++;

        if (textIndex === texts.length) {
            textIndex = 0;
        }
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// =========================
// Scroll Progress Bar
// =========================

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    const progressBar =
        document.getElementById("progress-bar");

    if (progressBar) {
        progressBar.style.width =
            progress + "%";
    }
});


// =========================
// Reveal Animation
// =========================

const revealItems =
document.querySelectorAll(
".glass-card,.edu-card,.project-card,.stat-card,.skill,.certificate-card"
);

function revealOnScroll() {

    const windowHeight =
    window.innerHeight;

    revealItems.forEach((item) => {

        const itemTop =
        item.getBoundingClientRect().top;

        if (itemTop < windowHeight - 100) {

            item.style.opacity = "1";

            item.style.transform =
            "translateY(0)";
        }
    });
}

revealItems.forEach((item) => {

    item.style.opacity = "0";

    item.style.transform =
    "translateY(40px)";

    item.style.transition =
    "all .8s ease";
});

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();


// =========================
// Active Navbar Link
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
        section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current =
            section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {
            link.classList.add("active");
        }
    });
});


// =========================
// Dark / Light Mode
// =========================

const themeToggle =
document.getElementById("theme-toggle");

// Load Saved Theme

if (
localStorage.getItem("theme") ===
"light"
) {

    document.body.classList.add(
    "light-mode"
    );

    themeToggle.innerHTML =
    '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener(
"click",
() => {

    document.body.classList.toggle(
    "light-mode"
    );

    if (
        document.body.classList.contains(
        "light-mode"
        )
    ) {

        localStorage.setItem(
        "theme",
        "light"
        );

        themeToggle.innerHTML =
        '<i class="fas fa-sun"></i>';

    } else {

        localStorage.setItem(
        "theme",
        "dark"
        );

        themeToggle.innerHTML =
        '<i class="fas fa-moon"></i>';
    }
}
);


// =========================
// Contact Form
// =========================

const contactForm =
document.querySelector(
".contact-form"
);

if (contactForm) {

    contactForm.addEventListener(
    "submit",
    (e) => {

        e.preventDefault();

        alert(
        "Thank you! Your message has been sent."
        );

        contactForm.reset();
    }
    );
}


// =========================
// Back To Top Button
// =========================

const topBtn =
document.createElement("button");

topBtn.innerHTML =
'<i class="fas fa-arrow-up"></i>';

topBtn.classList.add(
"top-btn"
);

document.body.appendChild(
topBtn
);

topBtn.style.position =
"fixed";

topBtn.style.bottom =
"25px";

topBtn.style.right =
"25px";

topBtn.style.width =
"50px";

topBtn.style.height =
"50px";

topBtn.style.border =
"none";

topBtn.style.borderRadius =
"50%";

topBtn.style.background =
"#d4af37";

topBtn.style.color =
"#000";

topBtn.style.cursor =
"pointer";

topBtn.style.display =
"none";

topBtn.style.zIndex =
"999";

window.addEventListener(
"scroll",
() => {

    if (
        document.documentElement
        .scrollTop > 300
    ) {

        topBtn.style.display =
        "block";

    } else {

        topBtn.style.display =
        "none";
    }
}
);

topBtn.addEventListener(
"click",
() => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
);
// Certificate Auto Slider

const slides =
document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

slides.forEach(slide=>{
slide.classList.remove("active");
});

slides[index].classList.add("active");
}

setInterval(()=>{

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

showSlide(currentSlide);

},2000);
