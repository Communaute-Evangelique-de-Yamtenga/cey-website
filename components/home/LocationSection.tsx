import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createClient } from "@/lib/supabase/server";

export async function LocationSection() {
  const supabase = await createClient();
  const { data: localisations } = await supabase.from("localisations").select("*").order("ordre");

  const principal = (localisations ?? []).find((l) => l.type === "principal");
  const annexes = (localisations ?? []).filter((l) => l.type === "annexe");

  return (
    <section id="Annexe_localisaion" className="scroll-mt-20 bg-blue-tint">
      <Container className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading lead="Venez" title="nous voir" />
          <Button href="/contact" variant="secondary" arrow>Nous contacter</Button>
        </div>

        <div className={`mt-11 grid grid-cols-1 gap-6 ${annexes.length > 0 ? "lg:grid-cols-[1.7fr_1fr]" : ""}`}>
          {principal && (
            <div className="flex flex-col overflow-hidden rounded-[28px] bg-white">
              <iframe
                src={principal.iframe_url}
                title={`Carte : ${principal.label}`}
                className="min-h-[340px] w-full flex-1 sm:min-h-[440px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <div className="flex items-start gap-3 p-6">
                <Icon name="pin" variant="Bold" size={26} className="mt-0.5 flex-none text-red" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">{principal.label}</h3>
                  {principal.adresse && <p className="mt-1 text-[15px] text-ink-muted">{principal.adresse}</p>}
                </div>
              </div>
            </div>
          )}

          {annexes.length > 0 && (
            <div className="flex flex-col gap-6">
              {annexes.map((annexe) => (
                <div key={annexe.id} className="flex flex-1 flex-col overflow-hidden rounded-[28px] bg-white">
                  <iframe
                    src={annexe.iframe_url}
                    title={`Carte : ${annexe.label}`}
                    className="min-h-[160px] w-full flex-1"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                  <div className="px-6 py-4">
                    <h3 className="font-display text-lg font-semibold text-ink">{annexe.label}</h3>
                    {annexe.adresse && <p className="text-sm text-ink-muted">{annexe.adresse}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
