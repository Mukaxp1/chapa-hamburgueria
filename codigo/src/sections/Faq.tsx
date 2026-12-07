import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'

const QA = [
  ['Dá para pedir a carne mais ou menos passada?', 'Dá. O padrão é ao ponto, mas é só escrever no pedido do WhatsApp: mal passada, ao ponto ou bem passada.'],
  ['Tem opção sem glúten ou vegetariana?', 'Temos pão sem glúten e um blend de grão-de-bico e cogumelos no lugar da carne. Avise no pedido. A chapa é a mesma, então não indicamos para quem tem doença celíaca.'],
  ['Por que o lanche chega montado separado?', 'O pão de cima vai num compartimento à parte para não amolecer com o vapor. Você fecha o lanche na hora de comer.'],
  ['Vocês têm batata e bebida?', 'Batata rústica, onion rings, refrigerante em lata e suco de laranja. Peça junto no WhatsApp.'],
  ['Como sei que o pedido foi confirmado?', 'Respondemos no WhatsApp com o total e o tempo de entrega. O lanche só vai para a chapa depois da sua confirmação.'],
]

export function Faq() {
  return (
    <section id="perguntas" aria-labelledby="fq-title" className="relative flex min-h-[100svh] flex-col justify-center py-24">
      <span data-st="away" aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px" />
      <div className="wrap grid gap-y-10 lg:grid-cols-2 lg:gap-x-6 lg:items-start">
        <div>
          <h2 id="fq-title" className="h2 max-w-[12ch]">Antes de pedir.</h2>
          <Button asChild className="mt-8"><a href="#monte">Montar meu lanche</a></Button>
        </div>
        <Accordion type="single" collapsible defaultValue="q0" className="border-t-2 border-ink/20">
          {QA.map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
