
const DAN_ZAPRTJA = 1;
const ODPRTJE = "12:00";
const ZAPRTJE = "21:00";
const DNEVI_V_MESTNIKU = ["nedeljah", "ponedeljkih", "torkih", "sredah", "četrtkih", "petkih", "sobotah"];


const REGEX_EPOSTA = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
// Slovenska številka: 040 123 456 ali 040123456
const REGEX_TELEFON = /^0\d{2}( \d{3} \d{3}|\d{6})$/;

const obrazec = document.querySelector("form");
const povzetek = document.getElementById("povzetek");


function vMinute(cas) {
  const [ure, minute] = cas.split(":").map(Number);
  return ure * 60 + minute;
}


function preveriIme(polje) {
  const besede = polje.value.trim().split(/\s+/);
  const veljavno =
    besede.length >= 2 &&
    besede.every((beseda) => /^[\p{L}'-]+$/u.test(beseda) && (beseda.match(/\p{L}/gu) || []).length >= 2);
  return veljavno ? "" : "Vnesite vsaj dve besedi (ime in priimek), vsaka naj ima vsaj dve črki.";
}


function preveriEposto(polje) {
  return REGEX_EPOSTA.test(polje.value.trim())
    ? ""
    : "Elektronski naslov ni v pravilni obliki (npr. janez.novak@primer.si).";
}

// Preveri slovensko telefonsko številko
function preveriTelefon(polje) {
  return REGEX_TELEFON.test(polje.value.trim())
    ? ""
    : "Vnesite številko v obliki 040 123 456 ali 040123456.";
}


function preveriDatum(polje) {
  if (!polje.value) {
    return "Izberite datum rezervacije.";
  }
  const [leto, mesec, dan] = polje.value.split("-").map(Number);
  const datum = new Date(leto, mesec - 1, dan);
  const danes = new Date();
  danes.setHours(0, 0, 0, 0);
  if (datum < danes) {
    return "Datum ne sme biti v preteklosti.";
  }
  if (datum.getDay() === DAN_ZAPRTJA) {
    return `Ob ${DNEVI_V_MESTNIKU[DAN_ZAPRTJA]} je restavracija zaprta. Izberite drug dan.`;
  }
  return "";
}


function preveriUro(polje) {
  if (!polje.value) {
    return "Izberite uro rezervacije.";
  }
  const minute = vMinute(polje.value);
  if (minute < vMinute(ODPRTJE) || minute > vMinute(ZAPRTJE)) {
    return `Rezervacije sprejemamo med ${ODPRTJE} in ${ZAPRTJE}.`;
  }
  return "";
}


function preveriOsebe(polje) {
  const vrednost = polje.value.trim();
  if (!/^\d+$/.test(vrednost) || Number(vrednost) < 1 || Number(vrednost) > 12) {
    return "Število oseb mora biti celo število med 1 in 12.";
  }
  return "";
}


function preveriSoglasje(polje) {
  return polje.checked ? "" : "Za oddajo rezervacije se morate strinjati z obdelavo osebnih podatkov.";
}


const pravila = {
  ime: preveriIme,
  eposta: preveriEposto,
  telefon: preveriTelefon,
  datum: preveriDatum,
  ura: preveriUro,
  osebe: preveriOsebe,
  soglasje: preveriSoglasje
};


function pokaziNapako(polje, sporocilo) {
  const vrstica = polje.closest(".vrstica");
  let napaka = vrstica.querySelector(".napaka");

  if (sporocilo) {
    if (!napaka) {
      napaka = document.createElement("small");
      napaka.className = "napaka";
      napaka.id = `napaka-${polje.id}`;
      vrstica.appendChild(napaka);
    }
    napaka.textContent = sporocilo;
    polje.classList.add("napaka-polje");
    polje.setAttribute("aria-invalid", "true");
    polje.setAttribute("aria-describedby", napaka.id);
  } else {
    if (napaka) {
      napaka.remove();
    }
    polje.classList.remove("napaka-polje");
    polje.removeAttribute("aria-invalid");
    polje.removeAttribute("aria-describedby");
  }
}

// Preveri eno polje in vrne true, če je veljavno
function preveriPolje(polje) {
  const sporocilo = pravila[polje.id](polje);
  pokaziNapako(polje, sporocilo);
  return sporocilo === "";
}

// Ustvari vrstico povzetka (dt + dd)
function dodajVrstico(seznam, oznaka, vrednost) {
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = oznaka;
  dd.textContent = vrednost;
  seznam.append(dt, dd);
}


function prikaziPovzetek() {
  const [leto, mesec, dan] = document.getElementById("datum").value.split("-").map(Number);
  const datum = new Date(leto, mesec - 1, dan).toLocaleDateString("sl-SI", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  const okvir = document.createElement("div");
  okvir.className = "povzetek";
  const naslov = document.createElement("h2");
  const ikona = document.createElement("i");
  ikona.className = "fa-solid fa-circle-check";
  ikona.setAttribute("aria-hidden", "true");
  naslov.append(ikona, " Povzetek rezervacije");
  const uvod = document.createElement("p");
  uvod.textContent = "Hvala! Vašo rezervacijo smo prejeli s temi podatki:";
  const seznam = document.createElement("dl");

  dodajVrstico(seznam, "Ime in priimek", document.getElementById("ime").value.trim());
  dodajVrstico(seznam, "Datum", datum);
  dodajVrstico(seznam, "Ura", document.getElementById("ura").value);
  dodajVrstico(seznam, "Število oseb", document.getElementById("osebe").value);

  okvir.append(naslov, uvod, seznam);
  povzetek.replaceChildren(okvir);
}


function obPosiljanju(dogodek) {
  dogodek.preventDefault();
  povzetek.replaceChildren();

  const polja = Object.keys(pravila).map((id) => document.getElementById(id));
  const vsaVeljavna = polja.map(preveriPolje).every(Boolean);

  if (vsaVeljavna) {
    prikaziPovzetek();
  } else {
    obrazec.querySelector(".napaka-polje").focus();
  }
}


function obPonastavitvi() {
  Object.keys(pravila).forEach((id) => pokaziNapako(document.getElementById(id), ""));
  povzetek.replaceChildren();
}

if (obrazec && povzetek) {
  Object.keys(pravila).forEach((id) => {
    const polje = document.getElementById(id);
    // sprotno preverjanje med vnosom
    polje.addEventListener("input", () => preveriPolje(polje));
  });
  obrazec.addEventListener("submit", obPosiljanju);
  obrazec.addEventListener("reset", obPonastavitvi);
}