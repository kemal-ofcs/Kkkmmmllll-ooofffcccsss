import { Check, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { CostEstimator } from "@/components/pricing/CostEstimator";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { formatRupiah, readyApps } from "@/lib/pricing";
import { readyAppUrl } from "@/lib/whatsapp";

/** Harga & Kalkulator (PRD §5.5, DESIGN.md §6.6). */
export function Pricing() {
  return (
    <section id="harga" className="container-page py-section">
      <SectionHeading label="04 / Harga" title="Estimasi Transparan, Tanpa Tebak-tebakan" />

      {/* Aplikasi Siap Pakai (Promo Awal, khusus aplikasi saja di luar pelatihan) */}
      <div className="mt-12">
        <div className="max-w-2xl">
          <p className="font-mono text-fg-muted text-label uppercase">Aplikasi Siap Pakai</p>
          <h3 className="mt-2 font-bold font-heading text-title">
            Masih repot input dan mengoreksi data satu per satu?
          </h3>
          <p className="mt-3 text-fg-muted">
            Aplikasi kami mempercepat input massal dan koreksi data harian tanpa ketik ulang di
            banyak spreadsheet. Harga promo awal di bawah khusus aplikasi saja (sekali bayar),
            berbeda dengan biaya pelatihan.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-border bg-surface">
          <ul className="divide-y divide-border">
            {readyApps.map((app) => (
              <li
                key={app.slug}
                className="grid gap-6 p-6 lg:grid-cols-12 lg:items-center lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <span className="inline-block rounded-sm bg-green-soft px-2.5 py-1 font-mono text-green text-label uppercase">
                    {app.promoLabel}
                  </span>
                  <h4 className="mt-3 font-bold font-heading text-title">{app.name}</h4>
                  <p className="mt-2 text-fg-muted text-sm">{app.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {/* <a> biasa agar membuka halaman penuh studi kasus, bukan drawer */}
                    <a
                      href={`/proyek/${app.slug}`}
                      className="rounded-sm text-accent hover:underline"
                    >
                      Lihat fitur &amp; screenshot
                    </a>
                    <a
                      href={
                        app.slug === "manajemen-sekolah" ? "/aplikasi-sekolah" : "/aplikasi-kantor"
                      }
                      className="rounded-sm text-accent hover:underline"
                    >
                      Halaman solusi
                    </a>
                  </div>
                </div>

                <ul className="flex flex-col gap-2 text-sm lg:col-span-5">
                  {app.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-green"
                        strokeWidth={2}
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3 lg:col-span-3 lg:items-end lg:text-right">
                  <div>
                    <p className="text-fg-muted text-sm line-through tabular-nums">
                      {formatRupiah(app.normalPrice)}
                    </p>
                    <p className="font-bold font-heading text-2xl tabular-nums sm:text-3xl">
                      {formatRupiah(app.promoPrice)}
                    </p>
                    <p className="mt-1 text-fg-muted text-xs">{app.priceNote}</p>
                  </div>
                  <Button asChild size="lg" className="w-full lg:w-auto">
                    <a href={readyAppUrl(site.waNumber, app)} target="_blank" rel="noopener">
                      <MessageCircle data-icon="inline-start" strokeWidth={1.75} />
                      Tanya via WhatsApp
                    </a>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 text-fg-muted text-xs">
          Pelatihan operator, migrasi data lama, atau penambahan fitur khusus tersedia dengan biaya
          terpisah.
        </p>
      </div>

      {/* Pembuatan Kustom (Kalkulator) */}
      <div className="mt-20 border-border border-t pt-14">
        <div className="max-w-2xl">
          <p className="font-mono text-fg-muted text-label uppercase">Pembuatan Kustom</p>
          <h3 className="mt-2 font-bold font-heading text-title">
            Butuh Aplikasi yang Dirancang dari Nol?
          </h3>
          <p className="mt-3 text-fg-muted">
            Pilih paket dasar atau atur spesifikasi di kalkulator untuk mendapatkan estimasi biaya
            awal.{" "}
            <a href="/jasa-pembuatan-website" className="rounded-sm text-accent hover:underline">
              Lihat detail jasa pembuatan website &amp; aplikasi
            </a>
            .
          </p>
        </div>
        <CostEstimator waNumber={site.waNumber} />
      </div>
    </section>
  );
}
