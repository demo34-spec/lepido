const species = {
  monarque: {
    name: "Le monarque",
    scientificName: "Danaus plexippus",
    search: "Danaus plexippus",
  },
  "belle-dame": {
    name: "La belle dame",
    scientificName: "Vanessa cardui",
    search: "Vanessa cardui",
  },
  "machaon-noir": {
    name: "Le machaon noir",
    scientificName: "Papilio polyxenes",
    search: "Papilio polyxenes",
  },
  "moro-sphinx": {
    name: "Le moro-sphinx",
    scientificName: "Macroglossum stellatarum",
    search: "Macroglossum stellatarum",
  },
};

const flowers = {
  coreopsis: {
    name: "Coréopsis lancéolé",
    scientificName: "Coreopsis lanceolata",
    search: "Coreopsis lanceolata",
    description: "Une floraison lumineuse de la fin du printemps à l’été, appréciée des pollinisateurs.",
    nectar: "Ses fleurs offrent nectar et pollen à divers insectes butineurs.",
    season: "Fin du printemps et été",
    garden: "Aime le soleil et les sols bien drainés. Laissez quelques graines aux oiseaux.",
  },
  echinacea: {
    name: "Échinacée pourpre",
    scientificName: "Echinacea purpurea",
    search: "Echinacea purpurea",
    description: "Une grande fleur estivale qui nourrit les butineurs et prolonge sa présence au jardin.",
    nectar: "Les fleurs attirent notamment abeilles et papillons pour leur nectar et leur pollen.",
    season: "Été et début d’automne",
    garden: "Ses capitules séchés peuvent rester en place pour nourrir les oiseaux en hiver.",
  },
  asclepiade: {
    name: "Asclépiade commune",
    scientificName: "Asclepias syriaca",
    search: "Asclepias syriaca",
    description: "Une plante hôte importante pour le monarque, aux grappes de fleurs parfumées.",
    nectar: "Ses fleurs riches en nectar attirent de nombreux insectes. Ses feuilles nourrissent les chenilles du monarque.",
    season: "Début et milieu de l’été",
    garden: "Elle s’étend facilement : vérifiez qu’elle convient à votre région avant de la planter.",
  },
  monarde: {
    name: "Monarde fistuleuse",
    scientificName: "Monarda fistulosa",
    search: "Monarda fistulosa",
    description: "Ses fleurs tubulaires parfumées sont une halte estivale pour les pollinisateurs.",
    nectar: "Le nectar des fleurs tubulaires attire abeilles, papillons et colibris.",
    season: "Été",
    garden: "Préfère le soleil et un sol drainé. Une bonne circulation d’air aide à garder le feuillage sain.",
  },
  rudbeckie: {
    name: "Rudbeckie hérissée",
    scientificName: "Rudbeckia hirta",
    search: "Rudbeckia hirta",
    description: "Ses pétales dorés entourent un cœur sombre, visible de loin dans les massifs d’été.",
    nectar: "Le cœur de la fleur fournit nectar et pollen aux abeilles et autres insectes.",
    season: "Été jusqu’au début de l’automne",
    garden: "Souvent de courte durée, elle se ressème volontiers si quelques fleurs montent en graines.",
  },
  phlox: {
    name: "Phlox des jardins",
    scientificName: "Phlox paniculata",
    search: "Phlox paniculata",
    description: "De grandes grappes parfumées colorent le jardin au cœur de l’été.",
    nectar: "Ses fleurs tubulaires sont visitées par des papillons et des papillons de nuit capables d’atteindre le nectar.",
    season: "Été",
    garden: "Choisissez un emplacement adapté à votre climat et arrosez au pied pendant les périodes sèches.",
  },
  "verge-dor": {
    name: "Verge d’or du Canada",
    scientificName: "Solidago canadensis",
    search: "Solidago canadensis",
    description: "Une floraison jaune tardive, précieuse quand beaucoup d’autres fleurs ont fané.",
    nectar: "Ses nombreuses petites fleurs fournissent nectar et pollen aux insectes en fin de saison.",
    season: "Fin de l’été et automne",
    garden: "Elle peut devenir envahissante. Préférez une espèce locale adaptée à votre région.",
  },
  aster: {
    name: "Aster de Nouvelle-Angleterre",
    scientificName: "Symphyotrichum novae-angliae",
    search: "Symphyotrichum novae-angliae",
    description: "Une floraison automnale abondante qui apporte de la couleur en fin de saison.",
    nectar: "Ses fleurs nourrissent les papillons et d’autres pollinisateurs avant l’hiver.",
    season: "Fin de l’été et automne",
    garden: "Plantez-le au soleil et vérifiez qu’il est indigène et adapté à votre zone.",
  },
};

const params = new URLSearchParams(window.location.search);
const speciesKey = params.get("espece");
const flowerKey = params.get("fleur");
const selectedSpecies = Object.prototype.hasOwnProperty.call(species, speciesKey)
  ? species[speciesKey]
  : null;
const selectedFlower = Object.prototype.hasOwnProperty.call(flowers, flowerKey)
  ? flowers[flowerKey]
  : null;
const selectedItem = selectedFlower || selectedSpecies;
const title = document.querySelector("#gallery-title");
const scientificName = document.querySelector("#gallery-latin");
const description = document.querySelector("#gallery-description");
const status = document.querySelector("#gallery-status");
const grid = document.querySelector("#gallery-grid");
const galleryContent = document.querySelector("#gallery-content");
const facts = document.querySelector("#gallery-facts");
const errorPanel = document.querySelector("#gallery-error");
const errorMessage = document.querySelector("#gallery-error-message");
const retryButton = document.querySelector("#gallery-retry");
const returnLink = document.querySelector("#gallery-return");
const footerReturnLink = document.querySelector("#gallery-footer-return");

function showError(message) {
  status.hidden = true;
  errorMessage.textContent = message;
  errorPanel.hidden = false;
}

if (selectedItem) {
  title.textContent = selectedItem.name;
  scientificName.textContent = selectedItem.scientificName;
  description.textContent = selectedFlower
    ? selectedFlower.description
    : `Une douzaine de photos pour découvrir ${selectedSpecies.name.toLowerCase()} sous différents angles.`;
  document.title = `Photos : ${selectedItem.name} — Ailes & Nature`;
  if (selectedFlower) {
    galleryContent.setAttribute("aria-label", `Photos et informations sur ${selectedFlower.name}`);
    returnLink.href = "fleurs.html#guide-fleurs";
    returnLink.textContent = "← Retour au guide des fleurs";
    footerReturnLink.href = "fleurs.html#guide-fleurs";
    footerReturnLink.textContent = "Découvrir les autres fleurs →";
    facts.hidden = false;
    [
      ["Nectar et pollinisateurs", selectedFlower.nectar],
      ["Floraison", selectedFlower.season],
      ["Au jardin", selectedFlower.garden],
    ].forEach(([label, text]) => {
      const item = document.createElement("div");
      const heading = document.createElement("strong");
      const content = document.createElement("p");
      heading.textContent = label;
      content.textContent = text;
      item.append(heading, content);
      facts.append(item);
    });
  }
} else {
  title.textContent = "Galerie introuvable";
  scientificName.textContent = "";
  description.textContent = "Choisissez une espèce ou une fleur dans le guide.";
  status.hidden = true;
  showError("Cette galerie n’existe pas. Retournez à l’un des guides pour choisir une espèce ou une fleur.");
  retryButton.hidden = true;
}

async function loadGallery() {
  if (!selectedItem) return;

  errorPanel.hidden = true;
  status.hidden = false;
  status.textContent = "Chargement des photos…";
  grid.replaceChildren();

  const query = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: selectedItem.search,
    gsrnamespace: "6",
    gsrlimit: "40",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "900",
    format: "json",
    origin: "*",
  });

  try {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${query}`);
    if (!response.ok) throw new Error(`Requête refusée (${response.status}).`);

    const data = await response.json();
    if (data.error) throw new Error(data.error.info || "La recherche Wikimedia Commons a échoué.");
    const photos = Object.values(data.query?.pages || {})
      .sort((first, second) => first.index - second.index)
      .map((page) => ({
        url: page.imageinfo?.[0]?.thumburl,
        source: page.imageinfo?.[0]?.descriptionurl,
      }))
      .filter((photo) => photo.url && photo.source)
      .slice(0, 12);

    if (photos.length === 0) {
      showError("Aucune photo n’a été trouvée pour cet élément. Réessayez un peu plus tard.");
      return;
    }

    photos.forEach((photo, index) => {
      const card = document.createElement("figure");
      card.className = "gallery-card";

      const link = document.createElement("a");
      link.href = photo.source;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Consulter la photo ${index + 1} sur Wikimedia Commons`);

      const image = document.createElement("img");
      image.src = photo.url;
      image.alt = `${selectedItem.name} — photo ${index + 1}`;
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => {
        card.remove();
        const remaining = grid.children.length;
        if (remaining === 0) {
          showError("Les photos n’ont pas pu être affichées. Réessayez un peu plus tard.");
        } else {
          const label = remaining === 1 ? "photo affichée" : "photos affichées";
          status.textContent = `${remaining} ${label} · Sélectionnez une image pour consulter sa source.`;
        }
      }, { once: true });

      const caption = document.createElement("figcaption");
      caption.textContent = `Photo ${String(index + 1).padStart(2, "0")} · Voir la source`;

      link.append(image);
      card.append(link, caption);
      grid.append(card);
    });

    const photoLabel = photos.length === 1 ? "photo disponible" : "photos disponibles";
    status.textContent = `${photos.length} ${photoLabel} · Sélectionnez une image pour consulter sa source.`;
  } catch (error) {
    console.error("Impossible de charger la galerie Wikimedia Commons.", error);
    showError("Impossible de charger les photos pour le moment. Vérifiez votre connexion, puis réessayez.");
  }
}

retryButton.addEventListener("click", loadGallery);
loadGallery();
