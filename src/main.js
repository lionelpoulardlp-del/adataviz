import './style.css'

let limite = 20
const url = 'https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/ilots-de-fraicheur-equipements-activites/records?limit='


let tousLesItems = []
function afficherCartes(liste) {
  let html = ''
  for (let i = 0; i < liste.length; i++) {
const item = liste[i]
const nom = item.nom_equipement || 'Sans nom'
const type = item.type_equipement || ''
const adresse = item.adresse || ''
const description = item.description || 'Pas de description'

html = html + '<div class="carte">'

html = html + '<h3>' + nom + '</h3>'
html = html + '<p>' + type + '</p>'
html = html + '<p>' + adresse + '</p>'

html = html + '<p class="description cachee">' + description + '</p>'
html = html + '<button class="btn">En savoir plus</button>'

html = html + '</div>'

  }
  document.getElementById('app').innerHTML = html
}
async function fetchData() {

document.getElementById('app').innerHTML = '<p>Chargement...</p>'

try {
  

    const response = await fetch(url + limite)

  const data = await response.json()
  const liste = data.results
  tousLesItems = liste
  
  afficherCartes(liste)
}
catch (erreur) {
  document.getElementById('app').innerHTML = '<p>Oups ! impossible de charger les données.</p>'
}
}

fetchData()

document.getElementById('app').addEventListener('click', function(event) {
  if (event.target.classList.contains('btn')) {
    const bouton = event.target
    const carte = bouton.parentElement
    const description = carte.querySelector('.description')
    description.classList.toggle('cachee')

    if (description.classList.contains('cachee')) {
      bouton.textContent = 'En savoir plus'
    } else {
      bouton.textContent = 'voir moins'
    }
  }
})
// Fonction de recherche
document.getElementById('recherche').addEventListener('input', function(event) {
  const recherche = event.target.value.toLowerCase() // Filtrer les items en fonction du nom, du type ou de l'adresse
  const resultats = tousLesItems.filter(function(item) { // Récupérer les champs à comparer, en gérant les valeurs nulles ou indéfinies
    const nom = item.nom_equipement || ''
    const type = item.type_equipement || ''
    const adresse = item.adresse || '' // Comparer les champs avec la recherche, en ignorant la casse
    return nom.toLowerCase().includes(recherche) || type.toLowerCase().includes(recherche) || adresse.toLowerCase().includes(recherche)
  })// Afficher les résultats filtrés 
  afficherCartes(resultats)
})

document.getElementById('btnPlus').addEventListener('click', function() { // Augmenter la limite de 20 à chaque clic et recharger les données
  limite = limite + 20
  fetchData()
})
