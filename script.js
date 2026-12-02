
// NAVIGATION MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});


// CLOSE MENU AFTER CLICKING A LINK
navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});


// DARK AND LIGHT THEME
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

// Load previously selected theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("portfolio-theme", "light");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("portfolio-theme", "dark");
    }
});


// ACTIVE NAVIGATION LINK WHILE SCROLLING
const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 130;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }
    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);


// DYNAMIC FOOTER YEAR
const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuBtn.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedMenuButton &&
        navLinks.classList.contains("show")
    ) {
        navLinks.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});


// PROJECT CATEGORY FILTERS

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");

projectFilters.forEach(button => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.projectFilter;

        // Update active button
        projectFilters.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        // Show projects matching the selected category
        projectCards.forEach(card => {
            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                cardCategory === selectedCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});
