import type {Metadata} from "next";
import Link from "next/link";

import {AV_ARTICLES, AV_INTRO, AV_PDF, AV_VERSION} from "@/lib/av2027";
import {buildPageMetadata} from "@/lib/seo/metadata";

const PATHNAME = "/algemene-voorwaarden";
const TITLE = "Algemene voorwaarden | DRO Renovaties";
const DESCRIPTION =
  "De algemene voorwaarden van DRO Renovaties, versie 2027. Ze worden bij elke offerte meegestuurd en zijn hier altijd te lezen en als pdf te downloaden.";

export const metadata: Metadata = buildPageMetadata({
  fallbackTitle: TITLE,
  fallbackDescription: DESCRIPTION,
  pathname: PATHNAME,
});

// Vaste pagina in code (gaat voor de CMS-route /[slug]), zodat de juridische tekst
// versiebeheerd is en exact gelijk aan de pdf. De vorige versie (augustus 2026)
// staat in het CMS op /algemene-voorwaarden-2026.
export default function AlgemeneVoorwaardenPage() {
  const linkClass = "font-semibold underline underline-offset-2 hover:text-brand-orange";

  return (
    <main className="bg-white">
      <div className="section-shell max-w-3xl py-12 sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">Algemene voorwaarden</h1>
        <p className="mt-3 text-sm font-semibold text-neutral-600">
          DRO Bouw en Aannemingsbedrijf B.V., handelend onder de naam DRO Renovaties · KvK 94825653 · BTW NL866905030B01 ·{" "}
          {AV_VERSION}
        </p>
        {AV_INTRO.map((p) => (
          <p className="mt-4 text-base leading-7 text-neutral-700" key={p}>
            {p}
          </p>
        ))}
        <p className="mt-4 text-base leading-7 text-neutral-700">
          <a className={linkClass} download href={AV_PDF}>
            Download de algemene voorwaarden als pdf
          </a>
          . Voor offertes die vóór 1 januari 2027 zijn uitgebracht, gelden de{" "}
          <Link className={linkClass} href="/algemene-voorwaarden-2026">
            voorwaarden van augustus 2026
          </Link>
          .
        </p>

        <nav aria-label="Artikelen" className="mt-8 rounded-lg border border-neutral-200 p-5">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-stone">Inhoud</p>
          <ol className="mt-3 grid gap-1 text-[15px] sm:grid-cols-2">
            {AV_ARTICLES.map((a) => (
              <li key={a.nr}>
                <a className="hover:text-brand-orange hover:underline" href={`#artikel-${a.nr}`}>
                  {a.nr}. {a.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {AV_ARTICLES.map((a) => (
          <section aria-labelledby={`artikel-${a.nr}`} className="mt-10 scroll-mt-28" key={a.nr}>
            <h2 className="text-xl font-bold text-brand-ink" id={`artikel-${a.nr}`}>
              Artikel {a.nr}. {a.title}
            </h2>
            {a.intro.map((p) => (
              <p className="mt-2 text-base leading-7 text-neutral-700" key={p}>
                {p}
              </p>
            ))}
            {a.clauses.map((c) => (
              <div className="mt-3" id={`artikel-${c.nr.replace(".", "-")}`} key={c.nr}>
                <p className="text-base leading-7 text-neutral-700">
                  <span className="font-semibold text-brand-ink">{c.nr}</span>{" "}
                  {c.lead ? <strong className="text-brand-ink">{c.lead} </strong> : null}
                  {c.text}
                </p>
                {c.sub?.length ? (
                  <ul className="mt-1 space-y-1 pl-6 text-base leading-7 text-neutral-700">
                    {c.sub.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                ) : null}
                {c.after?.map((p) => (
                  <p className="mt-1 text-base leading-7 text-neutral-700" key={p}>
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
