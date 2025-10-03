
/* Referencias a los elementos */
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const closeBtn = document.getElementById("close");

/* Al hacer click en el ícono hamburguesa, se abre el menú */
hamburger.addEventListener("click", () => {
    menu.classList.add("active");
});

/* Al hacer click en la X, se cierra el menú */
closeBtn.addEventListener("click", () => {
    menu.classList.remove("active");
});