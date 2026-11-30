import JsonLd from "./JsonLd";
import ShareButtons from "./ShareButtons";
import { SITE_URL } from "../lib/site";
import { localePath, type Locale } from "../i18n/config";
import { getExtra } from "../i18n/extra";
import { faqPageSchema } from "../lib/schema";

const IMG = "/assets/img/factory";

const SHARE_PAGE_LABEL: Record<Locale, string> = {
  en: "Share this page:",
  fr: "Partager cette page :",
  es: "Compartir esta página:",
  ar: "شارك هذه الصفحة:",
};

const GALLERY_IMAGES = [
  "argan-kernels-hand-sorting-basket",
  "argan-oil-hydraulic-cold-press",
  "argan-paste-cold-press-filter-discs",
  "argan-oil-dripping-cold-press-filters",
  "argan-oil-bottling-filling-machine",
  "argan-oil-glass-bottles-production-line",
  "argan-oil-cartons-packed-for-export",
  "argan-oil-pallets-truck-loading-export",
];

const PACKAGING_IMAGES = [
  "argan-oil-dropper-bottles-bulk-batch",
  "argan-oil-1l-bottle-golden-color",
  "argan-oil-5l-jerrycans-bulk-stock",
  "argan-oil-drums-pallet-wrapped",
  "argan-oil-ibc-container-1000l-pallet",
];

type Props = { locale: Locale };

export function FactoryGallery({ locale }: Props) {
  const copy = getExtra(locale).gallery;
  return (
    <section id="factory" className="section x-gallery">
      <div className="container">
        <div className="section-title center">
          <span className="eyebrow x-eyebrow">{copy.eyebrow}</span>
          <h2>{copy.h2}</h2>
          <p>{copy.lede}</p>
        </div>
        <div className="x-gallery__grid">
          {copy.items.map((item, i) => (
            <figure className={`x-gallery__item reveal x-gallery__item--${i}`} data-delay={`${(i % 4) * 0.08}s`} key={item.title}>
              <img src={`${IMG}/${GALLERY_IMAGES[i]}.webp`} alt={item.alt} loading="lazy" decoding="async" />
              <figcaption>
                <span className="x-gallery__step">{String(i + 1).padStart(2, "0")}</span>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PackagingFormats({ locale }: Props) {
  const copy = getExtra(locale).packaging;
  return (
    <section id="packaging" className="section x-pack">
      <div className="container">
        <div className="section-title center">
          <span className="eyebrow x-eyebrow">{copy.eyebrow}</span>
          <h2>{copy.h2}</h2>
          <p>{copy.lede}</p>
        </div>
        <div className="x-pack__grid">
          {copy.items.map((item, i) => (
            <article className="x-pack__card reveal" data-delay={`${i * 0.07}s`} key={item.size}>
              <div className="x-pack__media">
                <img src={`${IMG}/${PACKAGING_IMAGES[i]}.webp`} alt={item.alt} loading="lazy" decoding="async" />
                <span className="x-pack__size">{item.size}</span>
              </div>
              <div className="x-pack__body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <p className="x-pack__use">
                  <span className="x-pack__use-label">{copy.useLabel}:</span> {item.use}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="x-note">
          <i className="fas fa-file-alt"></i> {copy.note}
        </p>
      </div>
    </section>
  );
}

export function SpecsSection({ locale }: Props) {
  const copy = getExtra(locale).specs;
  return (
    <section id="specifications" className="section x-specs">
      <div className="container">
        <div className="section-title center">
          <span className="eyebrow x-eyebrow">{copy.eyebrow}</span>
          <h2>{copy.h2}</h2>
          <p>{copy.lede}</p>
        </div>
        <div className="x-specs__layout">
          <div className="x-table-wrap reveal">
            <table className="x-table">
              <thead>
                <tr>
                  <th scope="col">{copy.colParam}</th>
                  <th scope="col">{copy.colValue}</th>
                </tr>
              </thead>
              <tbody>
                {copy.rows.map(([param, value]) => (
                  <tr key={param}>
                    <th scope="row">{param}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="x-note x-note--left">
              <i className="fas fa-flask"></i> {copy.note}
            </p>
          </div>
          <div className="x-table-wrap reveal" data-delay="0.12s">
            <h3 className="x-specs__h3">{copy.compareH3}</h3>
            <table className="x-table x-table--compare">
              <thead>
                <tr>
                  {copy.compareHeaders.map((h, i) => (
                    <th scope="col" key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.compareRows.map(([label, a, b]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuickFaq({ locale, path }: Props & { path: string }) {
  const copy = getExtra(locale).faq;
  const schema = {
    "@context": "https://schema.org",
    ...faqPageSchema(
      copy.items.map(({ q, a }) => ({ question: q, answer: a })),
      path
    ),
  };
  return (
    <section id="quick-answers" className="section x-faq">
      <JsonLd data={schema} />
      <div className="container x-faq__layout">
        <div className="x-faq__intro">
          <span className="eyebrow x-eyebrow">{copy.eyebrow}</span>
          <h2>{copy.h2}</h2>
          <p>{copy.lede}</p>
          <a className="btn btn--ghost" href={localePath(locale, "/faq")}>
            {copy.moreCta} <i className="fas fa-arrow-right x-flip"></i>
          </a>
          <ShareButtons
            title={copy.h2}
            url={`${SITE_URL}${path}`}
            locale={locale}
            label={SHARE_PAGE_LABEL[locale]}
          />
        </div>
        <div className="x-faq__list">
          {copy.items.map((item, i) => (
            <details className="x-faq__item" key={item.q} open={i === 0}>
              <summary>
                <span className="x-faq__q">{item.q}</span>
                <i className="fas fa-plus" aria-hidden="true"></i>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
