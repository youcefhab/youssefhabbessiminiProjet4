// Pour chaque catégorie : unité -> valeur exprimée dans l'unité de base
// (mètre pour la longueur, kilogramme pour la masse).
// La température est traitée à part (formules).
const categories = {
  longueur: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344 },
  masse: { kg: 1, g: 0.001, mg: 0.000001, t: 1000, lb: 0.45359237 },
  temperature: { "°C": 1, "°F": 1, "K": 1 }
};

const choixCategorie = document.querySelector("#categorie");
const champValeur = document.querySelector("#valeur");
const choixDe = document.querySelector("#de");
const choixVers = document.querySelector("#vers");
const erreur = document.querySelector("#erreur");
const resultat = document.querySelector("#resultat");

// Remplit les deux listes d'unités selon la catégorie
function remplirUnites() {
  const unites = Object.keys(categories[choixCategorie.value]);
  choixDe.innerHTML = "";
  choixVers.innerHTML = "";
  for (const u of unites) {
    const o1 = document.createElement("option");
    o1.value = u;
    o1.textContent = u;
    choixDe.appendChild(o1);
    const o2 = document.createElement("option");
    o2.value = u;
    o2.textContent = u;
    choixVers.appendChild(o2);
  }
  choixDe.value = unites[0];
  choixVers.value = unites[1];
}

function convertir(valeur, categorie, de, vers) {
  if (categorie === "temperature") {
    let celsius;
    if (de === "°C") celsius = valeur;
    else if (de === "°F") celsius = (valeur - 32) * 5 / 9;
    else celsius = valeur - 273.15;

    if (vers === "°C") return celsius;
    if (vers === "°F") return celsius * 9 / 5 + 32;
    return celsius + 273.15;
  }
  const f = categories[categorie];
  return valeur * f[de] / f[vers];
}

function calculer() {
  const texte = champValeur.value.trim().replace(",", ".");
  erreur.textContent = "";
  resultat.textContent = "";

  if (texte === "") {
    erreur.textContent = "Veuillez saisir une valeur.";
    return;
  }
  const valeur = Number(texte);
  if (isNaN(valeur)) {
    erreur.textContent = "La valeur saisie n'est pas un nombre.";
    return;
  }
  const res = convertir(valeur, choixCategorie.value, choixDe.value, choixVers.value);
  resultat.textContent = `${valeur} ${choixDe.value} = ${Number(res.toPrecision(6))} ${choixVers.value}`;
}

choixCategorie.addEventListener("change", function () {
  remplirUnites();
  calculer();
});
champValeur.addEventListener("input", calculer);
choixDe.addEventListener("change", calculer);
choixVers.addEventListener("change", calculer);

// Inversion des unités
document.querySelector("#inverser").addEventListener("click", function () {
  const temp = choixDe.value;
  choixDe.value = choixVers.value;
  choixVers.value = temp;
  calculer();
});

remplirUnites();
