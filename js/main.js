const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => { 
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});
    
const scrollRevealOption = {
    origin: "bottom",
    distance: "50px",
    duration: 100,
};

scrollReveal().reveal(".header-image img", {
    ...scrollRevealOption,
    origin: "right",
});
scrollReveal().reveal(".header-content p", {
    ...scrollRevealOption,
    delay: 500,
});
scrollReveal().reveal(".header-content h1", {
    ...scrollRevealOption,
    delay: 1000,
});
scrollReveal().reveal(".header-btns", {
    ...scrollRevealOption,
    delay: 1500,
});
scrollReveal().reveal(".destination-card", {
    ...scrollRevealOption,
    interval: 500,
});
scrollReveal().reveal(".showcase-image img", {
    ...scrollRevealOption,
    origin: "left",
});
scrollReveal().reveal(".showcase-content h4", {
    ...scrollRevealOption,
    delay: 500,
});
scrollReveal().reveal(".showcase-content p", {
    ...scrollRevealOption,
    delay: 1000,
});
scrollReveal().reveal(".showcase-btn", {
    ...scrollRevealOption,
    delay: 1500,
});
scrollReveal().reveal(".banner-card", {
    ...scrollRevealOption,
    interval: 500,
});
scrollReveal().reveal(".discover-card", {
    ...scrollRevealOption,
    interval: 500,
});

const swiper = new Swiper(".swiper", {
    slidePerView: "auto",
    spaceBetween: 30,
    loop: true,
});
