const Portada = ({ libro, mini = false }) => {
  if (libro.imagen) {
    return <img src={libro.imagen} alt={libro.titulo} className="aspect-[3/4] w-full object-cover" />
  }

  if (mini) {
    return (
      <div className="flex aspect-[3/4] w-full items-center justify-center bg-cafe font-serif text-xl font-bold text-crema">
        {libro.titulo[0]}
      </div>
    )
  }

  return (
    <div className="flex aspect-[3/4] w-full flex-col justify-between bg-cafe p-4 text-crema">
      <div className="h-px w-10 bg-crema/60"></div>
      <p className="font-serif text-lg leading-snug font-semibold">{libro.titulo}</p>
      <p className="text-xs uppercase opacity-80">{libro.autor}</p>
    </div>
  )
}

export default Portada
