export function Carte(props) {
  return (
    <div className="carte">
      <h2>{props.nom}</h2>
      <ul className="carte-liste">
        <li>{props.type}</li>
        <li>{props.adresse}</li>
      </ul>
      <p className="description cachee">{props.description}</p>
      <button className="btn">En savoir plus</button>
    </div>
  )
}
