const SelectorEstrellas = ({ valor, onCambiar }) => (
  <div className="flex gap-1 text-3xl">
    {[1, 2, 3, 4, 5].map((numero) => (
      <button
        key={numero}
        type="button"
        onClick={() => onCambiar(numero)}
        className={numero <= valor ? 'text-terracota' : 'text-borde'}
      >
        ★
      </button>
    ))}
  </div>
)

export default SelectorEstrellas
