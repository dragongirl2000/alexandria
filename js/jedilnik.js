
const jedi = [
  { naziv: "Šopska solata", opis: "Paradižnik, kumare, paprika in beli sir", kategorija: "Predjedi", alergeni: ["Mleko"], cena: 6.5 },
  { naziv: "Ajvar s pogačo", opis: "Domač pečen ajvar s toplo pogačo", kategorija: "Predjedi", alergeni: ["Gluten"], cena: 5.9 },
  { naziv: "Tarator", opis: "Hladna juha iz jogurta, kumar in česna", kategorija: "Predjedi", alergeni: ["Mleko"], cena: 5.5 },
  { naziv: "Pečene paprike s sirom", opis: "Pečene paprike z drobljenim sirom in česnom", kategorija: "Predjedi", alergeni: ["Mleko"], cena: 7.2 },
  { naziv: "Postrv na žaru", opis: "Cela postrv z zelišči in limono", kategorija: "Glavne jedi", alergeni: ["Ribe"], cena: 17.9 },
  { naziv: "Tavče gravče", opis: "Počasi pečen fižol v glinenem loncu", kategorija: "Glavne jedi", alergeni: [], cena: 11.5 },
  { naziv: "Mešano meso na žaru", opis: "Čevapčiči, pleskavica in ražnjiči s prilogo", kategorija: "Glavne jedi", alergeni: ["Gluten"], cena: 16.9 },
  { naziv: "Polnjene paprike", opis: "Paprike z mletim mesom in rižem v paradižnikovi omaki", kategorija: "Glavne jedi", alergeni: ["Jajca"], cena: 12.8 },
  { naziv: "Sutlijaš", opis: "Rižev narastek z medom in cimetom", kategorija: "Sladice", alergeni: ["Mleko"], cena: 5.5 },
  { naziv: "Tulumbe", opis: "Ocvrto testo v sladkem sirupu", kategorija: "Sladice", alergeni: ["Gluten", "jajca"], cena: 5.9 },
  { naziv: "Baklava", opis: "Plasti listnatega testa z orehi in sirupom", kategorija: "Sladice", alergeni: ["Gluten", "oreščki"], cena: 6.2 },
  { naziv: "Palačinke z medom", opis: "Tanke palačinke z medom in mletimi orehi", kategorija: "Sladice", alergeni: ["Gluten", "mleko", "jajca", "oreščki"], cena: 6.0 }
];

const kategorije = ["Predjedi", "Glavne jedi", "Sladice"];
const vsebnik = document.getElementById("jedilnik");
const gumbiFilter = document.querySelectorAll(".gumb-filter");

function oblikujCeno(cena) {
  return cena.toFixed(2).replace(".", ",") + " €";
}


function ustvari(oznaka, besedilo = "", razred = "") {
  const el = document.createElement(oznaka);
  el.textContent = besedilo;
  if (razred) {
    el.className = razred;
  }
  return el;
}

// Ustvari vrstico tabele za eno jed
function ustvariVrstico(jed) {
  const vrstica = document.createElement("tr");
  vrstica.append(
    ustvari("td", jed.naziv),
    ustvari("td", jed.opis),
    ustvari("td", jed.alergeni.length ? jed.alergeni.join(", ") : "Brez alergenov"),
    ustvari("td", oblikujCeno(jed.cena))
  );
  return vrstica;
}


function ustvariOdsek(kategorija) {
  const odsek = document.createElement("section");
  const ovitek = ustvari("div", "", "tabela-drsenje");
  const tabela = ustvari("table", "", "tabela-jedi");
  const glava = document.createElement("thead");
  const vrsticaGlave = document.createElement("tr");
  const telo = document.createElement("tbody");

  ["Jed", "Opis", "Alergeni", "Cena"].forEach((naslov) => {
    vrsticaGlave.appendChild(ustvari("th", naslov));
  });
  glava.appendChild(vrsticaGlave);

  jedi
    .filter((jed) => jed.kategorija === kategorija)
    .forEach((jed) => telo.appendChild(ustvariVrstico(jed)));

  tabela.append(ustvari("caption", kategorija), glava, telo);
  ovitek.appendChild(tabela);
  odsek.append(ustvari("h2", kategorija), ovitek);
  return odsek;
}


function izrisiJedilnik(izbrana) {
  vsebnik.replaceChildren();
  kategorije
    .filter((kategorija) => izbrana === "Vse" || kategorija === izbrana)
    .forEach((kategorija) => vsebnik.appendChild(ustvariOdsek(kategorija)));
}


function oznaciGumb(izbrani) {
  gumbiFilter.forEach((gumb) => {
    const jeIzbran = gumb === izbrani;
    gumb.classList.toggle("izbrano", jeIzbran);
    gumb.setAttribute("aria-pressed", jeIzbran);
  });
}

if (vsebnik) {
  izrisiJedilnik("Vse");
  gumbiFilter.forEach((gumb) => {
    gumb.addEventListener("click", () => {
      oznaciGumb(gumb);
      izrisiJedilnik(gumb.dataset.kategorija);
    });
  });
}