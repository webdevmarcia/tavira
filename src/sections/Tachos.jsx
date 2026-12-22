import { tachosDe3 } from "../data/conteudo";
import { Cartao, TituloPagina } from "../components/ui";

export default function Tachos() {
  return (
    <section>
      <TituloPagina titulo="Tachos de 3" subtitulo="Preço do tacho para 3 pessoas" />

      <Cartao className="divide-y divide-neutral-100">
        {tachosDe3.map((t) => (
          <div key={t.prato} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
            <span className="text-neutral-800">
              {t.prato}
              {t.nota && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-medium whitespace-nowrap">
                  {t.nota}
                </span>
              )}
            </span>
            <span className="font-semibold tabular-nums whitespace-nowrap">{t.preco}</span>
          </div>
        ))}
      </Cartao>
    </section>
  );
}
