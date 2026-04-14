export function BarreRecherche({ onRecherche }) {
  return (
    <div className="barre-recherche">
      <input
        type="text"
        placeholder="Rechercher un équipement, un quartier..."
        onChange={(e) => onRecherche(e.target.value)}

      />
    </div>
  )
}
