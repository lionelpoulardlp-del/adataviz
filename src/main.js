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



    html += '<div class="carte">'
    html += '<h1>' + nom + '</h1>'
    html += '<p>' + type + '</p>'
    html += '<p>' + adresse + '</p>'
    html += '<p class="description cachee">' + description + '</p>'
    html += '<button class="btn">En savoir plus</button>'
    html += '</div>'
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
  } catch (erreur) {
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
      bouton.textContent = 'Voir moins'
    }
  }
})

document.getElementById('recherche').addEventListener('input', function(event) {
  const recherche = event.target.value.toLowerCase()
  const resultats = tousLesItems.filter(function(item) {
    const nom = item.nom_equipement || ''
    const type = item.type_equipement || ''
    const adresse = item.adresse || ''
    return nom.toLowerCase().includes(recherche) || type.toLowerCase().includes(recherche) || adresse.toLowerCase().includes(recherche)
  })
  afficherCartes(resultats)
})


document.getElementById('btnPlus').addEventListener('click', function() {
  limite = limite + 20
  fetchData()
})
