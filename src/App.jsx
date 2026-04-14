import { useEffect, useState } from 'react'
import { BarreRecherche } from './components/BarreRecherche.jsx'
import { Carte } from './components/Carte.jsx'
import { BoutonCharger } from './components/BoutonCharger.jsx'

function filtrerLieux(lieux, texte) {
  const lieuxFiltres = []

  for (let i = 0; i < lieux.length; i++) {
    const lieu = lieux[i]

    if (texte === '') {
      lieuxFiltres.push(lieu)
    }
    else if (lieu.nom && lieu.nom.toLowerCase().includes(texte.toLowerCase())) {
      lieuxFiltres.push(lieu)
    }
  }

  return lieuxFiltres
}


export function App() 

{
  
  const [lieux, setLieux] = useState([])
  const [texteRecherche, setTexteRecherche] = useState('')

  useEffect(() => {

    


    fetch('https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/ilots-de-fraicheur-equipements-activites/records?limit=100')

     .then(function(reponse) {


      return reponse.json()
      })

      .then(function(donnees) {

        console.log('lieu :', donnees.results[0])
        setLieux(donnees.results)
      })
    }, [])


  const lieuxFiltres = filtrerLieux(lieux, texteRecherche)

  return (
    <>
      <BarreRecherche onRecherche={setTexteRecherche} />

      <div id="app">

        {lieuxFiltres.length === 0 && <p>Aucun lieu trouvé.</p>}

        {lieuxFiltres.length > 0 && lieuxFiltres.map(function(item, index) {

          return (

            <Carte

              key={index}
              nom={item.nom}
              type={item.type}
              adresse={item.adresse}
              description={item.horaires_periode}
            />
          )
        })}
      </div>

      <BoutonCharger />
    </>
  )
}
