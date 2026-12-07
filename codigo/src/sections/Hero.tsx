import { Button } from '@/components/ui/button'
import { MENU, priceOf } from '@/three/store'

const from = Math.min(...MENU.map((m) => priceOf(m.build)))

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col">
      <span data-st="hero" className="pointer-events-none absolute inset-x-0 top-1/2 h-px" aria-hidden />
      <div className="wrap relative z-10 grid flex-1 content-center gap-y-8 pt-24 pb-16 max-lg:content-end max-lg:pt-[44svh] max-lg:pb-10 lg:grid-cols-2 lg:gap-x-6">
        <div>
          <h1 id="hero-title" className="h1 animate-enter" style={{ animationDelay: '150ms' }}>
            Hambúrguer de chapa, montado do seu jeito.
          </h1>
          <p className="lede mt-6 max-w-[44ch] text-graphite animate-enter" style={{ animationDelay: '320ms' }}>
            Blend de 180 g selado na chapa de ferro e pão brioche assado aqui toda tarde.
            Entrega no Rudge Ramos e arredores, <span data-assumed>das 18h às 23h30</span>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-enter" style={{ animationDelay: '460ms' }}>
            <Button asChild><a href="#monte">Montar meu lanche</a></Button>
            <Button asChild variant="outline"><a href="#cardapio">Ver o cardápio</a></Button>
          </div>
          <p className="mt-8 text-[15px] font-semibold animate-enter" style={{ animationDelay: '600ms' }}>
            Lanches a partir de R$ {from}. Arraste a tela e veja o lanche abrir camada por camada.
          </p>
        </div>
      </div>
    </section>
  )
}
