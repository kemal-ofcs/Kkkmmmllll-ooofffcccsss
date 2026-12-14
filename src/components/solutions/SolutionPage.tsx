import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { Picture } from "@/components/Picture";
import { Button } from "@/components/ui/button";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { type SolutionSlug, solutionList, solutions } from "@/data/solutions";
import { picture } from "@/lib/picture";
import { formatRupiah, getReadyApp, packages } from "@/lib/pricing";
import { generalUrl, readyAppUrl } from "@/lib/whatsapp";

export function solutionMetadata(slug: SolutionSlug): Metadata {
  const s = solutions[slug];
  const project = s.projectSlug ? getProject(s.projectSlug) : undefined;
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    keywords: s.keywords,
    alternates: { canonical: `/${s.slug}` },
    openGraph: {
      title: s.seoTitle,
      description: s.seoDescription,
      ...(project && { images: [{ url: project.cover.src.src, alt: project.cover.alt }] }),
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * Halaman landing solusi khusus per niat pencarian (Server Component murni, 0 KB client JS).
 */
export function SolutionPage({ slug }: { slug: SolutionSlug }) {
  const solution = solutions[slug];
  const project = solution.projectSlug ? getProject(solution.projectSlug) : undefined;
  const readyApp = solution.readyAppSlug ? getReadyApp(solution.readyAppSlug) : undefined;
  const otherSolutions = solutionList.filter((item) => item.slug !== slug);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pageUrl = new URL(`/${solution.slug}`, siteUrl).href;

  const mainEntity = readyApp
    ? {
        "@type": "SoftwareApplication",
        name: readyApp.name,
        description: solution.seoDescription,
        applicationCategory:
          slug === "aplikasi-sekolah" ? "EducationalApplication" : "BusinessApplication",
        operatingSystem: "Web, Windows, macOS, Linux, Android",
        url: pageUrl,
        ...(project && { image: new URL(project.cover.src.src, siteUrl).href }),
        featureList: solution.modules.map((m) => m.title),
        offers: {
          "@type": "Offer",
          price: readyApp.promoPrice,
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
          url: pageUrl,
        },
        creator: { "@type": "Organization", name: site.name, url: siteUrl },
      }
    : {
        "@type": "Service",
        name: solution.navLabel,
        description: solution.seoDescription,
        serviceType: "Jasa Pembuatan Website dan Aplikasi Kustom",
        url: pageUrl,
        areaServed: "ID",
        provider: { "@type": "Organization", name: site.name, url: siteUrl },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Paket Pembuatan Website & Aplikasi",
          itemListElement: packages.map((pkg) => ({
            "@type": "Offer",
            name: `Paket ${pkg.name} (${pkg.features[0]})`,
            description: pkg.description,
            price: pkg.price,
            priceCurrency: "IDR",
            url: new URL("/#harga", siteUrl).href,
          })),
        },
      };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
          { "@type": "ListItem", position: 2, name: solution.navLabel, item: pageUrl },
        ],
      },
      mainEntity,
      {
        "@type": "FAQPage",
        mainEntity: solution.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <main id="konten" tabIndex={-1} className="container-page pt-10 pb-section lg:pt-14">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD dari data statis sendiri
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 font-mono text-fg-muted text-label uppercase">
          <li>
            <a href="/" className="rounded-sm hover:text-fg">
              Beranda
            </a>
          </li>
          <li aria-hidden>/</li>
          <li>{solution.navLabel}</li>
        </ol>
      </nav>

      <header className="mt-6 max-w-4xl">
        <p className="font-mono text-fg-muted text-label uppercase">{solution.sectionLabel}</p>
        <h1 className="mt-3 font-bold text-display-l">{solution.h1}</h1>
        <p className="mt-5 text-body-l text-fg-muted">{solution.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {readyApp ? (
            <Button asChild size="lg">
              <a href={readyAppUrl(site.waNumber, readyApp)} target="_blank" rel="noopener">
                <MessageCircle data-icon="inline-start" strokeWidth={1.75} />
                Pesan via WhatsApp ({formatRupiah(readyApp.promoPrice)})
              </a>
            </Button>
          ) : (
            <Button asChild size="lg">
              <a href="/#harga">Hitung Estimasi di Kalkulator</a>
            </Button>
          )}
          {project ? (
            // <a> biasa agar membuka halaman studi kasus penuh, bukan drawer.
            <Button asChild size="lg" variant="outline">
              <a href={`/proyek/${project.slug}`}>Lihat Studi Kasus &amp; Screenshot</a>
            </Button>
          ) : (
            <Button asChild size="lg" variant="outline">
              <a href={generalUrl(site.waNumber)} target="_blank" rel="noopener">
                <MessageCircle data-icon="inline-start" strokeWidth={1.75} />
                Konsultasi via WhatsApp
              </a>
            </Button>
          )}
        </div>
      </header>

      {project && (
        <div className="relative mt-10 aspect-16/10 overflow-hidden rounded-lg border border-border bg-surface-2">
          <Picture
            data={picture(project.cover, "(min-width: 1280px) 1216px, 100vw", { eager: true })}
          />
        </div>
      )}

      {readyApp && (
        <section
          aria-labelledby="penawaran-siap-pakai"
          className="mt-12 flex flex-col items-start gap-6 rounded-lg border border-border bg-surface p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-xl">
            <span className="inline-block rounded-sm bg-green-soft px-2.5 py-1 font-mono text-green text-label uppercase">
              {readyApp.promoLabel}
            </span>
            <h2 id="penawaran-siap-pakai" className="mt-3 font-bold font-heading text-title">
              {readyApp.name}
            </h2>
            <p className="mt-3 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="font-bold font-heading text-3xl">
                {formatRupiah(readyApp.promoPrice)}
              </span>
              <span className="text-fg-muted text-base line-through">
                {formatRupiah(readyApp.normalPrice)}
              </span>
            </p>
            <p className="mt-2 text-fg-muted text-sm">
              {readyApp.priceNote}. {readyApp.trainingNote}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg">
              <a href={readyAppUrl(site.waNumber, readyApp)} target="_blank" rel="noopener">
                <MessageCircle data-icon="inline-start" strokeWidth={1.75} />
                Tanya via WhatsApp
              </a>
            </Button>
            {project?.liveUrl && (
              <Button asChild size="lg" variant="outline">
                <a href={project.liveUrl} target="_blank" rel="noopener">
                  Lihat Demo Live
                  <ArrowUpRight data-icon="inline-end" strokeWidth={1.75} />
                </a>
              </Button>
            )}
          </div>
        </section>
      )}

      {!readyApp && (
        <section aria-labelledby="paket-harga" className="mt-12">
          <h2 id="paket-harga" className="font-bold font-heading text-title">
            Pilihan Paket Mulai Dari
          </h2>
          <p className="mt-2 max-w-2xl text-fg-muted">
            Semua harga di bawah dihitung dari konfigurasi dasar kalkulator kami. Anda bisa
            menyesuaikan spesifikasi sesuai kebutuhan.
          </p>
          <div className="mt-6 overflow-hidden rounded-lg border border-border bg-surface">
            <ul className="divide-y divide-border">
              {packages.map((pkg) => (
                <li
                  key={pkg.id}
                  className="grid gap-4 p-6 sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <div className="sm:col-span-5">
                    <h3 className="font-bold font-heading text-title">{pkg.name}</h3>
                    <p className="mt-1 text-fg-muted text-sm">{pkg.description}</p>
                  </div>
                  <ul className="flex flex-col gap-1.5 text-sm sm:col-span-4">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="size-4 shrink-0 text-green" strokeWidth={2} aria-hidden />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="sm:col-span-3 sm:text-right">
                    <p className="font-mono text-fg-muted text-label uppercase">Mulai dari</p>
                    <p className="mt-1 font-bold font-heading text-xl tabular-nums">
                      {formatRupiah(pkg.price)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-fg-muted text-xs">
              Angka ini estimasi awal, bukan penawaran final. Harga akhir ditetapkan setelah sesi
              discovery.
            </p>
            <a href="/#harga" className="rounded-sm text-accent text-sm hover:underline">
              Buka kalkulator lengkap →
            </a>
          </div>
        </section>
      )}

      <section aria-labelledby="masalah-yang-diselesaikan" className="mt-section">
        <h2 id="masalah-yang-diselesaikan" className="font-bold font-heading text-title">
          {solution.problemsTitle}
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {solution.problems.map((problem) => (
            <li
              key={problem}
              className="flex items-start gap-3 rounded-lg border border-border bg-surface p-5 text-sm text-fg-muted"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2} aria-hidden />
              <span>{problem}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="daftar-modul" className="mt-section">
        <h2 id="daftar-modul" className="font-bold font-heading text-title">
          {solution.modulesTitle}
        </h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solution.modules.map((mod, i) => (
            <li key={mod.title} className="rounded-lg border border-border bg-surface p-6">
              <span className="font-mono text-fg-muted text-label">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-semibold font-heading text-title">{mod.title}</h3>
              <p className="mt-2 text-fg-muted text-sm">{mod.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {!readyApp && (
        <section aria-labelledby="contoh-karya" className="mt-section">
          <h2 id="contoh-karya" className="font-bold font-heading text-title">
            Contoh Proyek yang Sudah Dibangun
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug}>
                {/* <a> biasa agar membuka halaman penuh studi kasus, bukan drawer */}
                <a
                  href={`/proyek/${p.slug}`}
                  className="block h-full rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
                >
                  <p className="font-mono text-fg-muted text-label uppercase">{p.year}</p>
                  <h3 className="mt-2 font-semibold font-heading text-title">{p.title}</h3>
                  <p className="mt-2 text-fg-muted text-sm">{p.summary}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        aria-labelledby="perbandingan-solusi"
        className="mt-section rounded-lg border border-border bg-surface p-6 sm:p-8"
      >
        <h2 id="perbandingan-solusi" className="font-bold font-heading text-title">
          {solution.comparisonTitle}
        </h2>
        <p className="mt-3 max-w-3xl text-fg-muted">{solution.comparisonNote}</p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <a href="/#harga" className="rounded-sm text-accent hover:underline">
            Hitung estimasi pembuatan kustom →
          </a>
          {project && (
            <a href={`/proyek/${project.slug}`} className="rounded-sm text-accent hover:underline">
              Lihat detail {project.title} →
            </a>
          )}
        </div>
      </section>

      <section aria-labelledby="faq-solusi" className="mt-section">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-fg-muted text-label uppercase">FAQ</p>
            <h2 id="faq-solusi" className="mt-2 font-bold font-heading text-title">
              Pertanyaan Seputar {solution.navLabel}
            </h2>
          </div>
          <div className="divide-y divide-border border-border border-y lg:col-span-8">
            {solution.faq.map((f) => (
              <details key={f.question} name="faq-solusi" className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium text-body-l [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span aria-hidden className="shrink-0 font-mono text-accent text-lg">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-fg-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="solusi-lainnya" className="mt-section border-border border-t pt-12">
        <h2 id="solusi-lainnya" className="font-mono text-fg-muted text-label uppercase">
          Solusi Lainnya
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherSolutions.map((other) => (
            <a
              key={other.slug}
              href={`/${other.slug}`}
              className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <p className="font-semibold font-heading text-title">{other.navLabel}</p>
              <p className="mt-2 text-fg-muted text-sm">{other.seoDescription}</p>
            </a>
          ))}
          <a
            href="/#harga"
            className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
          >
            <p className="font-semibold font-heading text-title">Kalkulator Estimasi Biaya</p>
            <p className="mt-2 text-fg-muted text-sm">
              Atur ruang lingkup, tampilan, database, dan timeline untuk melihat estimasi biaya
              proyek Anda.
            </p>
          </a>
        </div>
      </section>
    </main>
  );
}
