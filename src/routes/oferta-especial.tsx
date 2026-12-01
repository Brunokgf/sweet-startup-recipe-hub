import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Copy, Loader2 } from "lucide-react";
import { loadOrder, saveOrder, upsellEligible, type Order } from "@/lib/order";
import { useReturnAfterPay } from "@/lib/use-return-after-pay";
import {
  COMBO_COURSES,
  COMBO_PRICE_CENTS,
  COMBO_PRODUCT_TITLE,
  COMBO_RECIPE_COUNT,
} from "@/lib/combo-offer";

export const Route = createFileRoute("/oferta-especial")({
  component: Upsell,
  head: () => ({
    meta: [
      { title: "Oferta Única — Combo de 4 Cursos Extras" },
      { name: "description", content: "Oferta exclusiva: leve 4 cursos extras de doces lucrativos por R$46." },
      { property: "og:title", content: "Oferta Única — Combo de 4 Cursos Extras" },
      { property: "og:description", content: "Oferta exclusiva: leve 4 cursos extras de doces lucrativos por R$46." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function Upsell() {
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pix, setPix] = useState<{ qrCodeBase64: string | null; qrCode: string | null } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const o = loadOrder();
    if (!upsellEligible(o)) {
      navigate({ to: "/pagamento-concluido", replace: true });
      return;
    }
    setOrder(o);
  }, [navigate]);

  const goBack = () => {
    if (window.history.length > 1) window.history.back();
    else navigate({ to: "/checkout" });
  };

  const accept = async () => {
    if (!order) return;
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/public/medusapay/create-pix", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...order.customer,
          amount: COMBO_PRICE_CENTS,
          productTitle: `${COMBO_PRODUCT_TITLE} (upsell)`,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error("Não foi possível gerar o PIX agora. Tente novamente.");
      setPix(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const paid = () => {
    if (!order) return;
    saveOrder({
      ...order,
      upsellDecided: true,
      items: [...order.items, { title: COMBO_PRODUCT_TITLE, cents: COMBO_PRICE_CENTS, charge: "upsell" }],
    });
    navigate({ to: "/pagamento-concluido" });
  };

  useReturnAfterPay(!!pix, paid);

  if (!order) return null;

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#2a160a] to-[#3d2314] px-4 py-10 text-amber-50">
      <div className="mx-auto max-w-lg rounded-2xl bg-gradient-to-br from-[#4a2c18] to-[#3d2314] p-6 text-center shadow-xl ring-1 ring-amber-500/30 sm:p-8">
        <p className="text-2xl font-black text-amber-300">🎉 Seu acesso ao Brigadeiro Gourmet está garantido!</p>
        <p className="mt-3 text-sm text-amber-200/80">
          Antes de continuar, preparamos uma condição especial para quem acabou de comprar:
        </p>
        <h1 className="mt-5 text-xl font-black uppercase text-amber-100">
          Complete seu cardápio com 4 cursos extras por apenas R$46
        </h1>
        <p className="mt-3 text-sm text-amber-200/80">
          Se você quiser oferecer mais opções às suas clientes, este combo reúne novas receitas para vender com um investimento que cabe no bolso.
        </p>
        <ul className="mt-5 space-y-2 text-left text-sm">
          {COMBO_COURSES.map((c) => (
            <li key={c} className="flex gap-2"><span>✅</span>{c}</li>
          ))}
        </ul>
        <div className="mt-6 rounded-xl bg-[#2a160a]/60 p-4 ring-1 ring-amber-500/30">
          <p className="text-sm text-amber-200/70">Valor separado: <span className="line-through">R$ 110,00</span></p>
          <p className="text-2xl font-black text-amber-300">Hoje, só nesse combo: R$ 46,00</p>
          <p className="mt-2 text-xs text-amber-200/80">
            Você economiza R$ 64,00 e leva {COMBO_RECIPE_COUNT} receitas extras para diversificar seu cardápio.
          </p>
        </div>

        {!pix ? (
          <>
            <p className="mt-5 text-[11px] font-semibold text-amber-300/80">
              ⚠️ Essa é uma cobrança adicional de R$46, separada do pedido que você já fez. Sem mensalidade.
            </p>
            {error && <p className="mt-3 text-sm text-amber-100">{error}</p>}
            <button
              onClick={accept}
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 py-4 text-sm font-black uppercase text-[#2a160a] shadow-lg disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "SIM, QUERO O COMBO POR R$46 🔥"}
            </button>
            <button onClick={goBack} className="mt-4 block w-full text-center text-xs text-amber-200/70 underline">
              Voltar para a página anterior
            </button>
          </>
        ) : (
          <div className="mt-6">
            <p className="font-bold text-amber-300">Pague R$ 46,00 com PIX (cobrança adicional)</p>
            <img
              src={
                pix.qrCodeBase64
                  ? pix.qrCodeBase64.startsWith("data:") ? pix.qrCodeBase64 : `data:image/png;base64,${pix.qrCodeBase64}`
                  : `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=${encodeURIComponent(pix.qrCode ?? "")}`
              }
              alt="QR Code PIX do combo"
              className="mx-auto mt-4 h-60 w-60 rounded-lg bg-white p-2"
            />
            {pix.qrCode && (
              <button
                onClick={async () => { await navigator.clipboard.writeText(pix.qrCode!); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                className="mt-4 inline-flex items-center gap-1 rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-[#2a160a]"
              >
                {copied ? <><Check className="h-3.5 w-3.5" /> Copiado</> : <><Copy className="h-3.5 w-3.5" /> Copiar código PIX</>}
              </button>
            )}
            <p className="mt-5 rounded-xl bg-[#2a160a]/60 px-4 py-3 text-xs font-semibold text-amber-200/90 ring-1 ring-amber-500/30">
              Após o pagamento, seu acesso será liberado automaticamente nesta página.
            </p>
            <button onClick={goBack} className="mt-3 block w-full text-center text-xs text-amber-200/70 underline">Voltar para a página anterior</button>
          </div>
        )}
      </div>
    </main>
  );
}
