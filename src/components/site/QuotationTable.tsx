import { amendmentQuotation, formatAed } from "@/lib/site";

export function QuotationTable() {
  const q = amendmentQuotation;
  return (
    <div className="overflow-hidden rounded-lg border bg-card shadow-card">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b bg-ink px-6 py-6 md:px-8">
        <div>
          <p className="eyebrow-light">Quotation · Ref. {q.reference}</p>
          <h3 className="mt-2 text-2xl text-ink-foreground md:text-3xl">{q.title}</h3>
        </div>
        <p className="text-sm text-ink-muted">Prices in {q.currency}</p>
      </div>
      <table className="w-full text-sm md:text-base">
        <thead>
          <tr className="border-b text-left text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <th className="w-14 px-6 py-4 font-medium md:px-8">No.</th>
            <th className="px-2 py-4 font-medium">Description</th>
            <th className="px-6 py-4 text-right font-medium md:px-8">Price (AED)</th>
          </tr>
        </thead>
        <tbody>
          {q.items.map((item, i) => (
            <tr key={item.description} className="border-b last:border-0 even:bg-muted/40">
              <td className="px-6 py-3.5 text-muted-foreground md:px-8">{String(i + 1).padStart(2, "0")}</td>
              <td className="px-2 py-3.5">
                {item.description}
                {"note" in item && item.note && (
                  <span className="ml-2 text-xs text-muted-foreground">({item.note})</span>
                )}
              </td>
              <td className="px-6 py-3.5 text-right tabular-nums md:px-8">{formatAed(item.price)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-gold bg-sand">
            <td className="px-6 py-5 md:px-8" />
            <td className="px-2 py-5 font-display text-2xl">Total</td>
            <td className="px-6 py-5 text-right font-display text-3xl tabular-nums text-gold-deep md:px-8">
              AED {formatAed(q.total)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
