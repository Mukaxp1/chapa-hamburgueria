const INFO: [string, string][] = [
  ['Horário', 'Terça a domingo, das 18h às 23h30'],
  ['Onde entregamos', 'Rudge Ramos, Baeta Neves, Jardim do Mar e Centro de São Bernardo'],
  ['Taxa de entrega', 'R$ 6, ou grátis em pedidos acima de R$ 80'],
  ['Tempo médio', '35 a 50 minutos depois do pedido confirmado'],
  ['Pagamento', 'Pix, cartão na entrega ou dinheiro'],
  ['Retirada', 'No balcão, no Rudge Ramos, com 10% de desconto'],
]

export function Delivery() {
  return (
    <section id="entrega" aria-labelledby="dl-title" className="on-night relative flex min-h-[100svh] flex-col justify-center py-24 text-cream">
      <span data-st="away" aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px" />
      <div className="wrap grid gap-y-10 lg:grid-cols-2 lg:gap-x-6 lg:items-start">
        <div>
          <h2 id="dl-title" className="h2 max-w-[13ch]">Quente na sua porta.</h2>
          <p className="lede mt-5 max-w-[40ch] text-fog">
            O lanche sai da chapa direto para a caixa térmica, com o pão separado do molho para não chegar murcho.
          </p>
        </div>
        <dl className="border-t-2 border-cream/15" data-assumed>
          {INFO.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] gap-6 border-b-2 border-cream/15 py-4 text-[16px]">
              <dt className="font-extrabold text-paper">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
