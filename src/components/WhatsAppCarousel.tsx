import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { assetUrl } from "@/lib/asset-url";
import printIsabela from "@/assets/print-isabela.jpg.asset.json";
import printLeticia from "@/assets/print-d14f9a5c.jpg.asset.json";
import printRachel from "@/assets/print-rachel.jpg.asset.json";
import printFernandaNova from "@/assets/print-fernanda-nova.jpg.asset.json";

export function WhatsAppCarousel() {
  const [index, setIndex] = useState(0);

  const printClass = "mx-auto block w-full max-w-[360px] rounded-[28px] border-[5px] border-[#111b21] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)]";

  const prints = [
    <img key="isabela" src={assetUrl(printIsabela)} alt="Conversa no WhatsApp com a aluna Isabela" width={714} height={1599} className={printClass} loading="lazy" />,
    <img key="fernanda" src={assetUrl(printFernandaNova)} alt="Conversa no WhatsApp com a aluna Fernanda" width={744} height={1552} className={printClass} loading="lazy" />,
    <img key="leticia" src={assetUrl(printLeticia)} alt="Conversa no WhatsApp com a aluna Letícia" width={714} height={1599} className={printClass} loading="lazy" />,
    <img key="rachel" src={assetUrl(printRachel)} alt="Conversa no WhatsApp com a aluna Rachel" width={720} height={1552} className={printClass} loading="lazy" />,
  ];

  const prev = () => setIndex((i) => (i === 0 ? prints.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === prints.length - 1 ? 0 : i + 1));

  return (
    <div className="mt-10">
      <div className="relative mx-auto flex max-w-[440px] items-center justify-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={prev}
          className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#128c7e] shadow-md shadow-emerald-900/20 ring-1 ring-emerald-300 transition hover:scale-105"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-5 w-5 text-white" />
        </button>

        <div className="w-full overflow-hidden rounded-[32px]">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {prints.map((print, i) => (
              <div key={i} className="w-full flex-none px-1">
                {print}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={next}
          className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#128c7e] shadow-md shadow-emerald-900/20 ring-1 ring-emerald-300 transition hover:scale-105"
          aria-label="Próximo"
        >
          <ChevronRight className="h-5 w-5 text-white" />
        </button>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {prints.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full transition-all ${
              i === index ? "bg-[#128c7e] w-5" : "bg-[#128c7e]/30"
            }`}
            aria-label={`Ir para print ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
