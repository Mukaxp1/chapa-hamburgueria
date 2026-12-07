import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { INGREDIENTS, BASE_PRICE, MENU, priceOf, setIngredient, setState, useStore } from '@/three/store'
import { Minus, Plus, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function Builder() {
  const build = useStore((s) => s.build)
  const menuId = useStore((s) => s.menuId)
  const [qty, setQty] = useState(1)
  const price = priceOf(build)
  const named = MENU.find((m) => m.id === menuId)

  const order = () => {
    const items = INGREDIENTS.filter((i) => build[i.id] > 0)
      .map((i) => (i.id === 'patty' && build.patty > 1 ? `${build.patty}x ${i.name}` : i.name))
      .join(', ')
    const text = `Olá, Chapa! Quero ${qty} ${named ? named.name : 'lanche montado'}${qty > 1 ? 's' : ''}: pão brioche, molho da casa, ${items}. Total: ${brl(price * qty)}.`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section id="monte" aria-labelledby="bd-title" className="relative flex min-h-[100svh] flex-col justify-center py-24">
      <span data-st="build" aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px" />
      <div className="wrap grid lg:grid-cols-2 lg:gap-x-6 max-lg:pt-[50svh]">
        <div className="lg:col-start-2">
          <h2 id="bd-title" className="h2">Monte o seu, camada por camada.</h2>
          <p className="lede mt-4 max-w-[42ch] text-graphite">
            Cada ingrediente que você escolhe cai no lanche ao lado. O pão brioche e o molho da casa já vêm em todos, por {brl(BASE_PRICE)}.
          </p>
          <div className="mt-6 rounded-3xl bg-cream p-5 shadow-[0_20px_60px_-30px_rgba(42,20,7,.6)] sm:p-6">
            <ul className="divide-y-2 divide-ink/10">
              {INGREDIENTS.map((ing) => {
                const n = build[ing.id]
                const multi = ing.max > 1
                return (
                  <li key={ing.id} className="flex items-center justify-between gap-4 py-2.5">
                    <div className="min-w-0">
                      <p className="font-extrabold">{ing.name} <span className="font-semibold text-graphite">+ {brl(ing.price)}</span></p>
                      <p className="text-sm text-graphite">{ing.note}</p>
                    </div>
                    {multi ? (
                      <div role="group" aria-label={`Quantidade de ${ing.name}`} className="flex shrink-0 items-center rounded-full border-2 border-ink/15">
                        <button type="button" aria-label={`Menos ${ing.name}`} onClick={() => setIngredient(ing.id, n - 1)} disabled={n <= 1} className="grid size-11 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30 cursor-pointer"><Minus className="size-4" aria-hidden /></button>
                        <span className="w-6 text-center font-extrabold tnum" aria-live="polite">{n}</span>
                        <button type="button" aria-label={`Mais ${ing.name}`} onClick={() => setIngredient(ing.id, n + 1)} disabled={n >= ing.max} className="grid size-11 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30 cursor-pointer"><Plus className="size-4" aria-hidden /></button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={n > 0}
                        aria-label={ing.name}
                        onClick={() => setIngredient(ing.id, n ? 0 : 1)}
                        className={cn(
                          'grid size-11 shrink-0 place-items-center rounded-full border-2 transition-[background-color,border-color,transform] duration-200 hover:scale-105 cursor-pointer',
                          n ? 'border-bic bg-bic text-white' : 'border-ink/20 bg-transparent'
                        )}
                      >
                        {n ? <Check className="size-5" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink/10 pt-4">
              <div className="flex items-center gap-3">
                <span id="bq" className="text-[15px] text-graphite">Lanches</span>
                <div role="group" aria-labelledby="bq" className="flex items-center rounded-full border-2 border-ink/15">
                  <button type="button" aria-label="Menos um lanche" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-11 place-items-center rounded-full hover:bg-ink/5 cursor-pointer"><Minus className="size-4" aria-hidden /></button>
                  <span className="w-6 text-center font-extrabold tnum">{qty}</span>
                  <button type="button" aria-label="Mais um lanche" onClick={() => setQty((q) => Math.min(9, q + 1))} className="grid size-11 place-items-center rounded-full hover:bg-ink/5 cursor-pointer"><Plus className="size-4" aria-hidden /></button>
                </div>
              </div>
              <p className="text-2xl font-black tnum" aria-live="polite">{brl(price * qty)}</p>
            </div>
            <Button className="mt-4 w-full" onClick={order}>Pedir no WhatsApp</Button>
            <button type="button" onClick={() => setState({ build: { ...MENU[0].build }, menuId: 'classico' })} className="mt-2 w-full py-2 text-sm font-semibold text-graphite hover:text-ink cursor-pointer">
              Voltar ao Clássico
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
