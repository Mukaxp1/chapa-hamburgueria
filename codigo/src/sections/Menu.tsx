import { Button } from '@/components/ui/button'
import { INGREDIENTS, MENU, priceOf, setState } from '@/three/store'
import { brl } from './Builder'

export function Menu() {
  const pick = (id: string) => {
    const m = MENU.find((x) => x.id === id)!
    setState({ build: { ...m.build }, menuId: id })
    document.getElementById('monte')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section id="cardapio" aria-labelledby="mn-title" className="relative flex min-h-[100svh] flex-col justify-center py-24">
      <span data-st="away" aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px" />
      <div className="wrap">
        <div className="grid gap-y-4 lg:grid-cols-2 lg:gap-x-6 lg:items-end">
          <h2 id="mn-title" className="h2 max-w-[14ch]">Os quatro que mais saem.</h2>
          <p className="lede max-w-[42ch] text-graphite">Toque em um para ver ele montado em 3D e trocar o que quiser antes de pedir.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {MENU.map((m) => (
            <article key={m.id} className="flex flex-col rounded-3xl bg-cream p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <h3 className="h3">{m.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-graphite">{m.text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Ingredientes">
                {INGREDIENTS.filter((i) => m.build[i.id]).map((i) => (
                  <li key={i.id} className="rounded-full bg-paper/60 px-2.5 py-1 text-[13px] font-semibold">
                    {i.id === 'patty' && m.build.patty > 1 ? `${m.build.patty}× carne` : i.name}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                <p className="text-xl font-black tnum">{brl(priceOf(m.build))}</p>
                <Button size="sm" variant="outline" className="shrink-0" onClick={() => pick(m.id)}>Montar este</Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
