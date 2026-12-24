const Paginacion = ({ pagina, totalPaginas, onCambiar }) => {
  if (totalPaginas <= 1) return null

  const numeros = []
  for (let i = 1; i <= totalPaginas; i++) {
    numeros.push(i)
  }

  return (
    <div className="mt-10 flex justify-center gap-2">
      <button className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel" disabled={pagina === 1} onClick={() => onCambiar(pagina - 1)}>
        Anterior
      </button>
      {numeros.map((numero) => (
        <button
          key={numero}
          onClick={() => onCambiar(numero)}
          className={numero === pagina ? 'inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro w-11' : 'inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel w-11'}
        >
          {numero}
        </button>
      ))}
      <button className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel" disabled={pagina === totalPaginas} onClick={() => onCambiar(pagina + 1)}>
        Siguiente
      </button>
    </div>
  )
}

export default Paginacion
