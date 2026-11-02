import type { SiteGenere } from "@/lib/generateur";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

// Rendu d'un site généré. `compact` réduit l'échelle pour les miniatures.
export function ApercuSite({ site, compact = false }: { site: SiteGenere; compact?: boolean }) {
  const { fond, texte, accent, doux } = site.palette;
  const ff = site.police === "serif" ? "ui-serif, Georgia, 'Times New Roman', serif" : "var(--font-geist-sans), system-ui, sans-serif";
  const pad = compact ? "px-5 py-6" : "px-8 py-12 md:px-14";

  return (
    <div style={{ background: fond, color: texte }} className="min-h-full text-left">
      <nav className={`flex items-center justify-between ${compact ? "px-5 py-3" : "px-8 py-5 md:px-14"}`}>
        <span style={{ fontFamily: ff }} className={`font-semibold ${compact ? "text-sm" : "text-lg"}`}>{site.nom}</span>
        <div className={`hidden items-center gap-5 opacity-70 sm:flex ${compact ? "text-[10px]" : "text-sm"}`}>
          {site.sections.slice(0, 3).map((s) => (
            <span key={s.titre}>{s.titre}</span>
          ))}
        </div>
        <span style={{ background: accent, color: fond }} className={`rounded-full font-medium ${compact ? "px-2.5 py-1 text-[10px]" : "px-4 py-2 text-sm"}`}>
          {site.hero.cta}
        </span>
      </nav>

      <header className={`${pad} ${compact ? "" : "md:py-20"}`}>
        <p style={{ color: accent }} className={`font-medium tracking-wide uppercase ${compact ? "text-[9px]" : "text-xs"}`}>{site.hero.surtitre}</p>
        <h1 style={{ fontFamily: ff }} className={`mt-2 max-w-3xl leading-[1.05] font-semibold tracking-tight ${compact ? "text-xl" : "text-4xl md:text-6xl"}`}>
          {site.hero.titre}
        </h1>
        <p className={`mt-3 max-w-xl opacity-75 ${compact ? "text-[11px]" : "text-lg"}`}>{site.hero.sousTitre}</p>
        <div className="mt-5 flex gap-2">
          <span style={{ background: accent, color: fond }} className={`rounded-full font-medium ${compact ? "px-3 py-1.5 text-[10px]" : "px-5 py-3 text-sm"}`}>{site.hero.cta}</span>
          <span style={{ borderColor: texte + "33" }} className={`rounded-full border ${compact ? "px-3 py-1.5 text-[10px]" : "px-5 py-3 text-sm"}`}>En savoir plus</span>
        </div>
        <div
          className={`mt-8 rounded-2xl ${compact ? "h-20" : "h-56 md:h-72"}`}
          style={{ background: `linear-gradient(135deg, ${accent}55, ${doux} 55%, ${accent}22)` }}
        />
      </header>

      {site.sections.map((s, i) => (
        <section key={s.titre + i} className={pad} style={i % 2 === 0 ? { background: doux } : undefined}>
          <h2 style={{ fontFamily: ff }} className={`font-semibold tracking-tight ${compact ? "text-sm" : "text-3xl"}`}>{s.titre}</h2>

          {s.texte && <p className={`mt-3 max-w-2xl opacity-80 ${compact ? "text-[10px]" : "text-base"}`}>{s.texte}</p>}

          {(s.type === "services" || s.type === "chiffres") && s.items && (
            <div className={`mt-5 grid gap-3 ${compact ? "grid-cols-3" : "md:grid-cols-3"}`}>
              {s.items.map((it) => (
                <div key={it.titre} className={`rounded-xl ${compact ? "p-2" : "p-5"}`} style={{ background: fond, border: `1px solid ${texte}14` }}>
                  {it.prix ? (
                    <div className="flex items-start justify-between gap-3">
                      <span className={compact ? "text-[10px]" : "text-base"}>{it.titre}</span>
                      <span style={{ color: accent }} className={`font-semibold ${compact ? "text-[10px]" : ""}`}>{it.prix}</span>
                    </div>
                  ) : (
                    <>
                      <p style={{ color: s.type === "chiffres" ? accent : undefined, fontFamily: ff }} className={`font-semibold ${s.type === "chiffres" ? (compact ? "text-base" : "text-4xl") : compact ? "text-[11px]" : "text-lg"}`}>{it.titre}</p>
                      {it.texte && <p className={`mt-1 opacity-70 ${compact ? "text-[9px]" : "text-sm"}`}>{it.texte}</p>}
                    </>
                  )}
                </div>
              ))}
            </div>
          )}

          {(s.type === "tarifs" || s.type === "horaires") && s.items && (
            <div className={`mt-5 max-w-2xl divide-y`} style={{ borderColor: texte + "1a" }}>
              {s.items.map((it) => (
                <div key={it.titre} className={`flex items-center justify-between ${compact ? "py-1.5 text-[10px]" : "py-3"}`} style={{ borderColor: texte + "1a" }}>
                  <span className="flex items-center gap-2">
                    {s.type === "horaires" && <Clock className={compact ? "size-2.5" : "size-4"} style={{ color: accent }} />}
                    {it.titre}
                  </span>
                  <span style={{ color: s.type === "tarifs" ? accent : undefined }} className="font-medium">{it.prix ?? it.texte}</span>
                </div>
              ))}
            </div>
          )}

          {s.type === "galerie" && (
            <div className={`mt-5 grid gap-3 ${compact ? "grid-cols-4" : "grid-cols-2 md:grid-cols-4"}`}>
              {(s.items ?? [{ titre: "" }, { titre: "" }, { titre: "" }, { titre: "" }]).map((it, k) => (
                <div key={k}>
                  <div
                    className={`rounded-xl ${compact ? "h-10" : "h-40"}`}
                    style={{ background: `linear-gradient(${120 + k * 40}deg, ${accent}${k % 2 ? "44" : "77"}, ${doux})` }}
                  />
                  {it.titre && (
                    <div className={`mt-1.5 flex justify-between ${compact ? "text-[8px]" : "text-sm"}`}>
                      <span>{it.titre}</span>
                      {it.prix && <span style={{ color: accent }}>{it.prix}</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {s.type === "contact" && (
            <div className={`mt-4 flex flex-wrap gap-x-6 gap-y-2 opacity-80 ${compact ? "text-[10px]" : "text-sm"}`}>
              <span className="flex items-center gap-1.5"><MapPin className={compact ? "size-3" : "size-4"} style={{ color: accent }} /> {site.ville ?? "Votre adresse"}</span>
              <span className="flex items-center gap-1.5"><Phone className={compact ? "size-3" : "size-4"} style={{ color: accent }} /> 05 00 00 00 00</span>
              <span className="flex items-center gap-1.5"><Mail className={compact ? "size-3" : "size-4"} style={{ color: accent }} /> contact@votresite.fr</span>
            </div>
          )}
        </section>
      ))}

      <footer className={`${compact ? "px-5 py-3 text-[9px]" : "px-8 py-8 text-sm md:px-14"} opacity-60`}>
        © {new Date().getFullYear()} {site.nom}
      </footer>
    </div>
  );
}
