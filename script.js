// Welcome message in browser console
console.log("Welcome to Divya's Portfolio!");

// Highlight the active navigation section
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.style.color =
            link.getAttribute("href") === "#" + current
                ? "#38bdf8"
                : "white";
    });
});