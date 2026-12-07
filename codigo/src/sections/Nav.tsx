import { Button } from '@/components/ui/button'
import { Mark } from './Mark'

export function Nav() {
  return (
    <header className="wrap absolute inset-x-0 top-0 z-20 flex h-20 items-center justify-between gap-6">
      <a href="#top" aria-label="Chapa, início" className="flex min-h-11 items-center"><Mark /></a>
      <nav aria-label="Principal" className="hidden items-center gap-8 text-[15px] font-semibold lg:flex">
        <a className="draw py-3" href="#lanche">O lanche</a>
        <a className="draw py-3" href="#monte">Monte o seu</a>
        <a className="draw py-3" href="#cardapio">Cardápio</a>
        <a className="draw py-3" href="#entrega">Entrega</a>
      </nav>
      <Button asChild size="sm"><a href="#monte">Montar meu lanche</a></Button>
    </header>
  )
}
