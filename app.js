// Optimized Toggle Navbar
const navbar = document.querySelector(".dropdown");
const hamburgBtn = document.querySelector(".hamburg");
const cancelBtn = document.querySelector(".cancel");

function toggleNavbar(isVisible) {
    navbar.style.visibility = isVisible ? "visible" : "hidden";
    navbar.style.opacity = isVisible ? "1" : "0";
    navbar.style.transition = "opacity 0.5s ease-in-out";
}

hamburgBtn.addEventListener("click", () => {
    toggleNavbar(true);
    navbar.style.display = 'block';
    if (window.innerWidth <= 768) {
        document.body.style.overflow = 'hidden';
    }
});

cancelBtn.addEventListener("click", () => {
    toggleNavbar(false);
    setTimeout(() => {
        navbar.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 500);  // Wait for the opacity transition to complete
});

// Typewriter Effect
const texts = ["FULL STACK WEB DEVELOPER", "MOBILE APP DEVELOPER", "GAME DEVELOPER"];
const textElements = document.querySelector(".typewriter-text");
let textIndex = 0;
let characterIndex = 0;

function typeWriter() {
    if (characterIndex < texts[textIndex].length) {
        textElements.innerHTML += texts[textIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(eraseText, 1000);
    }
}

function eraseText() {
    if (characterIndex > 0) {
        textElements.innerHTML = textElements.innerHTML.slice(0, -1);
        characterIndex--;
        setTimeout(eraseText, 50);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeWriter, 500);
    }
}

window.onload = typeWriter;

// Smooth Scrolling
function enableSmoothScrolling() {
    document.querySelectorAll('nav a, .dropdown a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href');
            const section = document.querySelector(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

enableSmoothScrolling();
