
function oblikujStevilo(stevilo) {
  return String(Math.round(stevilo * 10) / 10).replace(".", ",");
}


function jeVeljavnoStevilo(polje) {
  return /^\d+$/.test(polje.value) && Number(polje.value) >= 1 && Number(polje.value) <= 12;
}


function preracunaj(recept, polje) {
  const osnova = Number(polje.dataset.osnova);
  const porcije = Number(polje.value);
  recept.querySelectorAll("[data-kolicina]").forEach((el) => {
    el.textContent = oblikujStevilo((Number(el.dataset.kolicina) * porcije) / osnova);
  });
}


document.querySelectorAll(".recept").forEach((recept) => {
  const polje = recept.querySelector(".porcije");
  if (!polje) {
    return;
  }
  polje.addEventListener("input", () => {
    if (jeVeljavnoStevilo(polje)) {
      preracunaj(recept, polje);
    }
  });
 
  polje.addEventListener("change", () => {
    if (!jeVeljavnoStevilo(polje)) {
      polje.value = polje.dataset.osnova;
    }
    preracunaj(recept, polje);
  });
});