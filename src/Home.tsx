import { questions } from "./selectionGuide";
import { eventIds } from "./occasions";
import { filmIds, filmSlug } from "./stories";
import {
  ArrowRight,
  Clapperboard,
  Layers,
  Play,
  FileUser,
  Landmark,
  BadgeCheck,
  UserRoundX,
  ImageDown,
  ShieldCheck,
  Heart,
  LayoutGrid,
  ChevronDown,
  Menu,
  X,
  Languages,
  PenLine,
  Eye,
  Download,
  Save,
  Flower2,
  Camera,
  ScrollText,
  Crown,
  Leaf,
  MessageCircle,
} from "lucide-react";
import { base, categories, templates, sample, type T } from "./data";
import { setIds, setsSlug } from "./sets";
import { animatedIds, animatedSlug } from "./animated";
import { maharashtraIds } from "./maharashtra";
import { optionsFor } from "./phrases";
import { faqs, readings } from "./content";
import { info, href, imageName } from "./site";
import { pages, overrides } from "./landing";
import { dimensions, textOf } from "./draw";
const shortcuts: [string, string][] = [
  ["नमुने", "Wedding cards"],
  ["फोटोसह", "With photos"],
  ["साधी", "Simple"],
  ["पारंपरिक", "Traditional"],
  ["PDF छपाई", "Print PDF"],
  ["WhatsApp", "WhatsApp"],
  ["मांडणी", "Wording format"],
];
function MotionBadge({ id, t }: { id: number; t: T }) {
  return (
    <>
      <canvas
        className="motion-overlay"
        data-motion={id}
        width={288}
        height={512}
        aria-hidden="true"
      />
      <span className="motion-badge">
        <Play size={13} fill="currentColor" />
        {filmIds.includes(id) ? t("चित्रफीत", "Film") : t("व्हिडिओ", "Video")}
      </span>
    </>
  );
}
function Logo({ en }: { en: boolean }) {
  return (
    <a className="brand" href={href("", en)}>
      <img width="46" height="44" src={base + "lotus.svg"} alt="" />
      Marathit<span>.in</span>
    </a>
  );
}
function BiodataLink({ t, compact = false }: { t: T; compact?: boolean }) {
  const label = t("बायोडाटा बनवा", "Create biodata");
  return (
    <a className="bio-link" href="https://marathit.in/biodata/">
      <FileUser size={20} aria-hidden="true" />
      <span>{label}</span>
      {compact ? (
        <span className="bio-short">{t("बायोडाटा", "Biodata")}</span>
      ) : (
        <ArrowRight size={18} aria-hidden="true" />
      )}
    </a>
  );
}

// Pages where readers are planning a wedding, so a biodata is a likely need.
export const biodataPaths = [
  "",
  "wedding",
  "engagement",
  "lagna-patrika-majkur",
  "lagna-patrika-format-in-marathi",
  "maharashtrian-lagna-patrika",
];
function BiodataBanner({ t }: { t: T }) {
  return (
    <aside className="bio-banner wrap" aria-labelledby="bio-heading">
      <img
        src={base + "biodata.svg"}
        width="154"
        height="124"
        loading="lazy"
        alt=""
      />
      <div>
        <h2 id="bio-heading">{t("लग्नाचा बायोडाटा", "Marriage biodata")}</h2>
        <p>
          {t(
            "फोटो आणि माहिती जोडा. मराठी, इंग्रजी किंवा दोन्ही भाषांत मोफत बायोडाटा तयार करा.",
            "Add your photo and details to create a free biodata in Marathi, English or both.",
          )}
        </p>
      </div>
      <BiodataLink t={t} />
    </aside>
  );
}

function Header({ en, t, path }: { en: boolean; t: T; path: string }) {
  return (
    <header>
      <div className="wrap top">
        <Logo en={en} />
        <nav>
          <a href={href("", en)}>{t("मुखपृष्ठ", "Home")}</a>
          <a href="#designs">{t("लग्नपत्रिका डिझाइन्स", "Designs")}</a>
          <div className="types">
            <button aria-expanded="false" aria-controls="occasions">
              {t("निमंत्रण प्रकार", "Invitations")}
              <ChevronDown size={16} />
            </button>

            <div id="occasions" className="dropdown" hidden>
              {categories.map((c) => (
                <a key={c[0]} href={href(c[0], en)}>
                  {t(c[1], c[2])}
                </a>
              ))}
            </div>
          </div>
          <a href="#how">{t("कशी बनवायची?", "How it works")}</a>
          <a href="#faq">{t("प्रश्नोत्तरे", "FAQs")}</a>
        </nav>
        <BiodataLink t={t} compact />
        <a
          className="lang"
          href={href(path, !en)}
          hrefLang={en ? "mr" : "en"}
          lang={en ? "mr" : "en"}
        >
          <Languages size={19} />
          {en ? (
            "मराठी"
          ) : (
            <>
              <span>English</span>
              <abbr title="English">EN</abbr>
            </>
          )}
        </a>
        <button
          className="hamburger"
          aria-expanded="false"
          aria-label={t("मेनू", "Menu")}
        >
          <Menu />
          <X />
        </button>
      </div>
    </header>
  );
}
function Flourish({ ganesh = false }: { ganesh?: boolean }) {
  const sprig = (
    <svg viewBox="0 0 86 26" width="76" height="26" aria-hidden="true">
      <path
        d="M1 14Q34 14 50 13C72 12 65 24 57 20S63 9 75 14M29 14Q46 12 54 7T66 9"
        stroke="currentColor"
        fill="none"
      />
      <path
        d="M41 12Q31 12 28 6Q39 5 41 12M52 16Q42 16 38 22Q50 22 52 16M72 13Q77 7 84 13Q77 19 72 13"
        fill="currentColor"
      />
      <circle fill="currentColor" cx="22" cy="14" r="2" />
    </svg>
  );
  return (
    <span aria-hidden="true" className="flourish">
      {sprig}
      {ganesh && (
        <img src={base + "ganesh.svg"} width="54" height="54" alt="" />
      )}
      {ganesh && sprig}
    </span>
  );
}
export function Home({ path, en }: { path: string; en: boolean }) {
  const {
    cat,
    c,
    r,
    landing,
    name,
    summary,
    featured,
    t,
    designs: order,
  } = info(path, en);
  const choices = optionsFor(path);
  const preset = overrides(landing);
  const options = JSON.stringify(preset);
  const example = { ...sample(cat, featured), ...preset };
  const [heroWidth, heroHeight] = animatedIds.includes(featured)
    ? [480, 853]
    : dimensions(example);
  const image = (id: number, cover = false, hero = false) => {
    const src = base + "samples/",
      file =
        hero && landing ? landing.slug + ".webp" : imageName(id, cat, cover);
    return {
      src: src + file,
      srcSet:
        src +
        "s-" +
        file +
        " " +
        (cover ? 360 : 288) +
        "w, " +
        src +
        file +
        " " +
        (cover ? 648 : 480) +
        "w",
    };
  };
  const restore = (
    <button className="restore" hidden data-restore="">
      <Save size={16} />
      {t("जतन केलेला मसुदा उघडा", "Open saved draft")}
    </button>
  );
  const names = [
    t("सर्व डिझाइन्स", "All designs"),
    t("पारंपरिक", "Traditional"),
    t("शाही", "Royal"),
    t("फुलांची", "Floral"),
    t("आधुनिक", "Modern"),
    t("फोटोसह", "Photo"),
    t("आवडते", "Favourites"),
    t("महाराष्ट्रीय", "Maharashtrian"),
    t("अ‍ॅनिमेटेड", "Animated"),
    t("पत्रिका + व्हिडिओ", "Card + video"),
    t("चित्रफीत", "Films"),
  ];
  const icons = [
    LayoutGrid,
    ScrollText,
    Crown,
    Flower2,
    Leaf,
    Camera,
    Heart,
    Landmark,
    Clapperboard,
    Layers,
    Play,
  ];
  const curated = order !== eventIds[cat];
  const answers = !path
    ? faqs
    : questions[path]
      ? [questions[path]]
      : faqs.filter((x) => !x[0].includes("लग्न") || x === faqs[0]).slice(0, 2);

  const filters = [0, 10, 8, 9, 7, 5, 1, 2, 3, 4, 6].filter(
    (i) =>
      i === 0 ||
      i === 6 ||
      order.some((id) => {
        if (i === 10) return filmIds.includes(id);
        if (i === 9) return setIds.includes(id);
        if (i === 8) return animatedIds.includes(id);
        if (i === 7) return maharashtraIds.includes(id);
        return (
          templates[id].group === i ||
          (i === 5 && id === 11) ||
          (i === 4 && templates[id].group === 5)
        );
      }),
  );
  const visible = order.map((id) => templates[id]);
  const benefits = [
    t("पूर्णपणे मोफत", "Completely free"),
    t("नोंदणीची गरज नाही", "No registration"),
    t("वॉटरमार्क नाही", "No watermark"),
    t("HD डाउनलोड", "HD downloads"),
    t("WhatsApp वर शेअर करा", "Share on WhatsApp"),
  ];
  const benefitsIcons = [
    BadgeCheck,
    UserRoundX,
    ShieldCheck,
    ImageDown,
    MessageCircle,
  ];
  const guide = (x: string[]) => (
    <>
      <p>{t(x[3], x[5])}</p>
      <blockquote lang="mr">{x[4]}</blockquote>
    </>
  );
  return (
    <>
      <Header {...{ en, t, path }} />
      <main
        data-designs={curated ? eventIds[cat].join(",") : undefined}
        data-path={path}
        data-category={cat}
        data-preset={options}
      >
        {path && (
          <div className="wrap trail">
            <a href={href("", en)}>{t("मुखपृष्ठ", "Home")}</a>{" "}
            <span aria-hidden="true">›</span> {name}
          </div>
        )}
        {landing ? (
          <>
            <section className="feature wrap">
              <div>
                <Flourish />
                <h1>{name}</h1>
                <p>{summary}</p>
                <div className="actions">
                  <button className="primary" data-start={featured}>
                    <PenLine size={19} />
                    {t(...landing.action)}
                  </button>
                  <a className="secondary" href="#designs">
                    {t("डिझाइन्स पाहा", "See designs")}
                  </a>
                </div>
                {restore}
                <small>
                  <ShieldCheck size={17} />
                  {t(
                    "मोफत · नोंदणी नाही · वॉटरमार्क नाही",
                    "Free · No sign-up · No watermark",
                  )}
                </small>
              </div>
              <button
                className="featuredCard"
                data-start={featured}
                data-preview=""
              >
                <img
                  {...image(featured, false, true)}
                  width={heroWidth}
                  height={heroHeight}
                  sizes="(max-width:760px) 200px, 290px"
                  alt={t(
                    templates[featured].mr + " · " + c[1],
                    templates[featured].en + " invitation preview",
                  )}
                  fetchPriority="high"
                />
                {animatedIds.includes(featured) && (
                  <MotionBadge id={featured} t={t} />
                )}
              </button>
            </section>
            <aside className="tip wrap">
              <p>{t(...landing.tip)}</p>
            </aside>
            <details
              className="example wrap"
              open={path === "lagna-patrika-format-in-marathi"}
            >
              <summary>
                {t("निमंत्रणाचा संपूर्ण मजकूर", "Read the full Marathi invitation")}
              </summary>
              <blockquote lang="mr">{textOf(example)}</blockquote>
              <button className="secondary" data-start={featured}>
                {t("हा नमुना वापरा", "Edit this example")}
              </button>
            </details>
          </>
        ) : path === "privacy" ? (
          <article className="narrow intro">
            <h1>{t("गोपनीयता धोरण", "Privacy")}</h1>
            <p>
              {t(
                "मजकूर, फोटो आणि पाहुण्यांची यादी तुमच्या ब्राउझरमध्येच हाताळली जाते. बदल केल्यावर मसुदा आपोआप याच उपकरणावर जतन होतो. सामायिक उपकरणावर हे बंद करता येते. आवडते डिझाइन आणि भाषेची निवडही येथेच साठवली जाते. मसुदा हटवण्यासाठी संपादकातील पर्याय वापरा. सर्व स्थानिक माहिती काढण्यासाठी ब्राउझरचा साइट डेटा साफ करा. शेअर करताना तुम्ही निवडलेल्या अ‍ॅपकडे पत्रिका जाते.",
                "Text, photos and guest lists are processed locally. Edits autosave on this device unless switched off. Guest lists are not saved. Delete your draft in the editor or clear site data to remove local information. Sharing transfers your file to the app you choose.",
              )}
            </p>
          </article>
        ) : r ? (
          <article className="narrow intro">
            <h1>{t(r[1], r[2])}</h1>
            {guide(r)}
            <a className="primary" href="#designs">
              {t("डिझाइन निवडा", "Choose a design")}
            </a>
          </article>
        ) : (
          <>
            <section className="hero">
              <div className="stage">
                <div className="copy">
                  <Flourish ganesh />
                  <h1>
                    {path === "wedding"
                      ? t("कुटुंबाच्या वतीने", "Invite guests with a family")
                      : cat
                        ? t("तुमच्या खास सोहळ्यासाठी,", "Celebrate together with")
                        : t("तुमच्या खास दिवसासाठी,", "For your special day,")}
                    <br />
                    <em>
                      {path === "wedding"
                        ? t("लग्नाचे निमंत्रण", "wedding invitation")
                        : cat
                          ? t(c[1] + " निमंत्रण", c[2] + " invitations")
                          : t("सुंदर मराठी लग्नपत्रिका", "a Marathi wedding card")}
                    </em>
                  </h1>
                  <p>
                    {path === "wedding" ? (
                      t(
                        "वधू-वरांच्या आईवडिलांची नावे, मूळ गाव व इतर कार्यक्रमांसह संपूर्ण लग्नपत्रिका बनवा.",
                        "Add both sets of parents, hometowns and family events to a full Marathi wedding invitation.",
                      )
                    ) : (
                      <>
                        {t(
                          "आवडते डिझाइन निवडा, माहिती भरा आणि काही मिनिटांत",
                          "Pick a design, add your details and create your free",
                        )}
                        <br />
                        {t(
                          "तुमची डिजिटल " +
                            (cat ? "निमंत्रणपत्रिका" : "लग्नपत्रिका") +
                            " मोफत तयार करा.",
                          "digital invitation in minutes.",
                        )}
                      </>
                    )}
                  </p>
                  <div className="actions">
                    <button className="primary" data-start={order[0]}>
                      <PenLine size={21} />
                      {cat
                        ? t("निमंत्रण बनवा", "Create invitation")
                        : t("लग्नपत्रिका बनवा", "Create invitation")}
                    </button>
                    <a className="secondary" href="#designs">
                      <LayoutGrid size={20} />
                      {t("डिझाइन्स पाहा", "See designs")}
                    </a>
                  </div>
                  {restore}
                </div>
                <div className="fan">
                  {[order[1], order[2], order[0]].map((id) => (
                    <button
                      key={id}
                      data-start={id}
                      data-preview=""
                      data-cover={!cat ? "" : undefined}
                    >
                      <img
                        width="648"
                        height="972"
                        {...image(id, !cat)}
                        sizes="(max-width: 760px) 168px, 260px"
                        alt={t(templates[id].mr, templates[id].en)}
                        fetchPriority={id === order[0] ? "high" : "auto"}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </section>
            <ul className="benefits">
              {benefits.map((b, i) => {
                const Icon = benefitsIcons[i];
                return (
                  <li key={i}>
                    <Icon />
                    {b}
                  </li>
                );
              })}
            </ul>
          </>
        )}
        {choices.length > 0 && (
          <section className="narrow copybook">
            <h2>
              {path === "lagna-patrika-majkur"
                ? t("५२ निमंत्रण संदेश व ६ चारोळ्या", "52 messages and 6 verses")
                : t("मजकूर निवडा", "Choose your wording")}
            </h2>
            {choices.map(([label, english, items], i) => (
              <details key={label} open={i === 0}>
                <summary>
                  {t(label, english)} · {items.length}
                </summary>
                {items.map((phrase, j) => (
                  <div className="phrase" key={j}>
                    <p lang="mr">{phrase}</p>
                    <button
                      className="secondary"
                      data-start={featured}
                      data-insert={english === "Verses" ? "verse" : "message"}
                    >
                      {t("पत्रिकेत वापरा", "Use on card")}
                    </button>
                  </div>
                ))}
              </details>
            ))}
          </section>
        )}
        {!path && (
          <div
            role="group"
            className="quick wrap"
            aria-label={t("लग्नपत्रिकेचे प्रकार", "Wedding card styles")}
          >
            <a href={href("maharashtrian-lagna-patrika", en)}>
              {t("महाराष्ट्रीय", "Maharashtrian")}
            </a>
            <a href={href(setsSlug, en)}>{names[9]}</a>
            <a href={href(filmSlug, en)}>{names[10]}</a>
            <a href={href(animatedSlug, en)}>{names[8]}</a>
            {pages.slice(0, 7).map((p, i) => (
              <a key={p.slug} href={href(p.slug, en)}>
                {t(...shortcuts[i])}
              </a>
            ))}
          </div>
        )}
        <section id="designs" className="wrap gallery" hidden={!order.length}>
          <h2>
            <Flourish />
            {cat
              ? t(c[1] + " डिझाइन्स", c[2] + " designs")
              : t("लग्नपत्रिका डिझाइन्स", "Wedding invitation designs")}
            <Flourish />
          </h2>
          <div
            role="group"
            className="occasion-picker"
            aria-label={t("कार्यक्रम निवडा", "Choose an occasion")}
          >
            {categories.map(([slug, mr, english], index) => (
              <a
                key={slug}
                href={href(slug, en) + "#designs"}
                aria-current={index === cat ? "true" : undefined}
              >
                {t(mr, english)}
              </a>
            ))}
          </div>
          <div className="filters">
            {filters.map((i) => {
              const n = names[i];
              const Icon = icons[i];
              return (
                <button aria-pressed={i === 0} key={i} data-filter={i}>
                  <Icon size={18} />
                  {n}
                </button>
              );
            })}
          </div>
          <div className="grid">
            {visible.map(({ id, mr, en: english }) => (
              <article
                className="tile"
                key={id}
                data-id={id}
                data-group={templates[id].group}
                data-film={filmIds.includes(id) ? "" : undefined}
                data-pair={setIds.includes(id) ? "" : undefined}
                data-animated={animatedIds.includes(id) ? "" : undefined}
                data-maharashtrian={
                  maharashtraIds.includes(id) ? "" : undefined
                }
              >
                <button className="thumb" data-start={id} data-preview="">
                  <picture>
                    <source
                      media="(max-width: 600px)"
                      srcSet={base + "samples/s-" + imageName(id, cat)}
                    />
                    <img
                      {...image(id)}
                      sizes="(max-width: 960px) 44vw, (max-width: 1340px) 21vw, 288px"
                      width="480"
                      height={animatedIds.includes(id) ? 853 : 720}
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                      alt={t(mr, english) + " · " + t(c[1], c[2])}
                    />
                  </picture>
                  {animatedIds.includes(id) && <MotionBadge id={id} t={t} />}
                </button>
                <button
                  className="fav"
                  aria-label={t("आवडते", "Favourite") + " " + t(mr, english)}
                  aria-pressed="false"
                  data-like={id}
                >
                  <Heart size={20} />
                </button>
                <h3>{t(mr, english)}</h3>
                <div className="choose">
                  <button
                    className="secondary"
                    aria-label={
                      t("पूर्वावलोकन", "Preview") + " " + t(mr, english)
                    }
                    data-start={id}
                    data-preview=""
                  >
                    <Eye size={19} />
                  </button>
                  <button className="primary" data-start={id}>
                    {t("हे डिझाइन निवडा", "Use this design")}
                  </button>
                </div>
              </article>
            ))}
          </div>
          <button
            className="secondary"
            style={{ margin: "24px auto" }}
            data-more=""
            hidden
          >
            {t("आणखी डिझाइन्स पाहा", "Show more designs")}
          </button>
          {curated && (
            <div className="links">
              <a href={href("", en) + "#designs"}>
                {t("सर्व लग्नपत्रिका डिझाइन्स पाहा", "Browse all wedding designs")}{" "}
                →
              </a>
            </div>
          )}
          <p data-empty="" hidden>
            {t(
              "डिझाइनवरील हृदय दाबून ते आवडीच्या यादीत जतन करा.",
              "Tap the heart on a design to save it here.",
            )}
          </p>
        </section>
        {biodataPaths.includes(path) && <BiodataBanner t={t} />}
        {path && categories.some((a) => a[0] === path) && (
          <article className="narrow">
            <h2>{t(c[1] + " मजकूर नमुना", c[2] + " invitation sample")}</h2>
            <blockquote lang="mr">{textOf(example)}</blockquote>
            <button className="secondary" data-start={order[0]}>
              {t("हा नमुना वापरा", "Use this wording")}
            </button>
          </article>
        )}
        <section className="how" id="how">
          <div className="wrap">
            <h2>
              {landing
                ? t(...landing.action)
                : t(
                    cat
                      ? "निमंत्रणपत्रिका कशी बनवायची?"
                      : "ऑनलाइन लग्नपत्रिका कशी बनवायची?",
                    "How to create your invitation",
                  )}
            </h2>
            <div>
              {[LayoutGrid, PenLine, Download].map((Icon, i) => (
                <div key={i}>
                  <Icon />
                  <h3>
                    {
                      [
                        t("डिझाइन निवडा", "Choose a design"),
                        t("माहिती भरा", "Add your details"),
                        t("डाउनलोड करा", "Download and share"),
                      ][i]
                    }
                  </h3>
                  <p>
                    {
                      [
                        t(
                          "डिझाइन मोठे करून पाहा. आवडलेली पत्रिका निवडा.",
                          "Preview the artwork and choose your favourite.",
                        ),
                        t(
                          "नावे, तारीख, वेळ व पत्ता भरा. हवा असल्यास फोटो जोडा.",
                          "Add names, date, time, address and photos.",
                        ),
                        t(
                          "मजकूर तपासा. फोटो किंवा PDF जतन करा व पाहुण्यांना पाठवा.",
                          "Check your wording, save a photo or PDF and send it to guests.",
                        ),
                      ][i]
                    }
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="narrow">
          {!path && (
            <>
              {" "}
              <h2>{t("लग्नपत्रिका निवडा", "Find a wedding invitation")}</h2>
              <div className="links">
                {pages.map((p) => (
                  <a key={p.slug} href={href(p.slug, en)}>
                    {t(...p.title)}
                  </a>
                ))}
              </div>
            </>
          )}
          <h2>{t("निमंत्रण प्रकार", "Invitation types")}</h2>
          <div className="links">
            {categories.map((x) => (
              <a key={x[0]} href={href(x[0], en)}>
                {t(x[1], x[2])}
              </a>
            ))}
          </div>
          {!path && (
            <>
              {" "}
              <h2>{t("लग्नपत्रिकेसाठी मजकूर", "Wording for your invitation")}</h2>
              {readings.map((x) => (
                <p key={x[0]}>
                  <a href={href(x[0], en)}>{t(x[1], x[2])} →</a>
                </p>
              ))}
            </>
          )}
          {(!cat || ["reception", "engagement", "haldi"].includes(path)) &&
            path !== "privacy" && (
              <>
                <h2>{t("लग्नाची तयारी", "Plan the wedding")}</h2>
                <div className="links">
                  <a href="https://marathit.in/lagna/">
                    {t(
                      "खर्च, पाहुणे व तयारीची यादी",
                      "Budget, guests and checklist",
                    )}
                  </a>
                  <a href="https://marathit.in/info/lagnapatrika-majkur/">
                    {t(
                      "दोन्ही कुटुंबांसाठी पत्रिकेचा मजकूर",
                      "Wording for both families",
                    )}
                  </a>
                  <a href="https://marathit.in/calendar/2027/vivah-muhurat/">
                    {t("२०२७ विवाह मुहूर्त", "2027 wedding dates")}
                  </a>
                  {path !== "save-the-date-marathi" && (
                    <a href={href("save-the-date-marathi", en)}>
                      {t("तारीख कळवा", "Save the date")}
                    </a>
                  )}
                  {path !== "wedding" && (
                    <a href={href("wedding", en)}>
                      {t("कौटुंबिक लग्नपत्रिका", "Family wedding cards")}
                    </a>
                  )}
                </div>
              </>
            )}
          <h2 id="faq">
            {t("वारंवार विचारले जाणारे प्रश्न", "Frequently asked questions")}
          </h2>
          {answers.map((x) => (
            <details key={x[0]}>
              <summary>
                {cat && x === faqs[0]
                  ? t("निमंत्रण बनवण्यासाठी पैसे द्यावे लागतात का?", x[2])
                  : t(x[0], x[2])}
              </summary>
              <p>{t(x[1], x[3])}</p>
            </details>
          ))}
        </section>
        <div className="narrow offline">
          <button className="secondary" data-offline="" hidden>
            {t("ऑफलाइन वापरासाठी जतन करा", "Save for offline use")}
          </button>
          <p role="status" data-status=""></p>
        </div>
      </main>
    </>
  );
}
export function Footer({ en }: { en: boolean }) {
  const t: T = (mr, english) => (en ? english : mr);
  return (
    <footer>
      <div className="wrap">
        <div className="footer-tools">
          <Logo en={en} />
          <BiodataLink t={t} />
        </div>
        <div className="links">
          {[
            ["", "मराठीत.in मुखपृष्ठ", "Marathit.in home"],
            ["lagna/", "लग्नाची तयारी", "Wedding tools"],
            ["blog/", "मराठी लेख", "Marathi articles"],
            ["calendar/", "मराठी दिनदर्शिका", "Marathi calendar"],
            [
              "edu/marathi-barakhadi-alphabets/",
              "मराठी बाराखडी",
              "Marathi alphabet",
            ],
            ["wishes/", "मराठी शुभेच्छा", "Marathi wishes"],
          ].map((x) => (
            <a key={x[0]} href={"https://marathit.in/" + x[0]}>
              {t(x[1], x[2])}
            </a>
          ))}
          <a href={href("privacy", en)}>{t("गोपनीयता धोरण", "Privacy")}</a>
          <a href="https://marathit.in/contact/">
            {t("आमच्याशी संपर्क", "Contact us")}
          </a>
        </div>
      </div>
    </footer>
  );
}
