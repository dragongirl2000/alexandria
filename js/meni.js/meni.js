const gumb = document.querySelector(".meni-gumb");
const meni = document.getElementById("glavni-meni");

if (gumb && meni) {
  const ikona = gumb.querySelector("i");
  gumb.addEventListener("click", () => {
    const odprto = meni.classList.toggle("odprto");
    gumb.setAttribute("aria-expanded", odprto);
    ikona.className = odprto ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });
}