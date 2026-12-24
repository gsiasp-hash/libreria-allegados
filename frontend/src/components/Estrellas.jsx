const Estrellas = ({ valor }) => {
  const llenas = Math.round(valor)

  return (
    <span className="text-terracota">
      {'★'.repeat(llenas)}
      <span className="text-borde">{'★'.repeat(5 - llenas)}</span>
    </span>
  )
}

export default Estrellas
