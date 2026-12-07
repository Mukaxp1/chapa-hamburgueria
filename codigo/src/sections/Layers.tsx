const LAYERS = [
  ['Pão brioche', 'Assado aqui toda tarde, com manteiga e um toque de mel. Selado na chapa antes de montar.'],
  ['Alface e tomate', 'Alface americana bem fria e duas rodelas de tomate, para equilibrar a gordura.'],
  ['Cebola', 'Em rodelas finas. Peça crua ou passada na chapa até dourar.'],
  ['Cheddar', 'Uma fatia por carne, derretida com a tampa na chapa nos últimos segundos.'],
  ['Blend de 180 g', 'Acém e peito moídos na hora, sem tempero além de sal e pimenta. Sai ao ponto, a menos que você peça outro.'],
  ['Molho da casa', 'Maionese de alho e páprica defumada no pão de baixo. Vai em todos os lanches.'],
]

export function Layers() {
  return (
    <section id="lanche" aria-labelledby="ly-title" className="relative min-h-[200svh]">
      <span data-st="layers" aria-hidden className="pointer-events-none absolute inset-x-0 top-[25%] h-px" />
      <span data-st="layers" aria-hidden className="pointer-events-none absolute inset-x-0 top-[75%] h-px" />
      <div className="wrap grid min-h-[200svh] lg:grid-cols-2 lg:gap-x-6">
        <div className="py-24 max-lg:pt-[52svh] lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
          <h2 id="ly-title" className="h2 max-w-[14ch]">O que vai dentro do Clássico.</h2>
          <ul className="mt-8 border-t-2 border-ink/20">
            {LAYERS.map(([name, text]) => (
              <li key={name} className="grid gap-1 border-b-2 border-ink/20 py-3.5 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-6">
                <h3 className="text-[16px] font-extrabold">{name}</h3>
                <p className="text-[15px] leading-relaxed text-graphite">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
