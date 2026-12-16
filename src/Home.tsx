import React, { useState, useEffect } from "react";
import {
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
  Check,
} from "lucide-react";
import { base, categories, templates, T, Data, sample } from "./data";
import { faqs, readings, routeInfo } from "./content";
import { draft } from "./storage";
export function Logo() {
  return (
    <a className="brand" href={base}>
      <img width="46" height="44" src={base + "lotus.svg"} alt="" />
      Marathit<span>.in</span>
    </a>
  );
}
export function Header({
  t,
  en,
  toggle,
}: {
  t: T;
  en: boolean;
  toggle: () => void;
}) {
  const [menu, set] = useState(false),
    [drop, show] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          show(false);
        }
      }}
    >
      <div className="wrap top">
        <Logo />
        <nav
          className={menu ? "opened" : ""}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) {
              set(false);
              show(false);
            }
          }}
        >
          <a href={base}>{t("मुखपृष्ठ", "Home")}</a>
          <a href="#designs">{t("लग्नपत्रिका डिझाइन्स", "Designs")}</a>
          <div
            className="types"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) show(false);
            }}
          >
            <button aria-expanded={drop} onClick={() => show(!drop)}>
              {t("निमंत्रण प्रकार", "Invitations")}
              <ChevronDown size={16} />
            </button>
            {drop && (
              <div className="dropdown">
                {categories.map((c) => (
                  <a key={c[0]} href={base + c[0] + "/"}>
                    {t(c[1], c[2])}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href="#how">{t("कशी बनवायची?", "How it works")}</a>
          <a href="#faq">{t("वारंवार विचारले जाणारे प्रश्न", "FAQs")}</a>
        </nav>
        <button className="lang" onClick={toggle}>
          <Languages size={19} />
          {en ? "मराठी" : "English"}
        </button>
        <button
          className="hamburger"
          aria-expanded={menu}
          aria-label={t("मेनू", "Menu")}
          onClick={() => set(!menu)}
        >
          {menu ? <X /> : <Menu />}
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
export function Home({
  path,
  t,
  open,
  editing,
}: {
  editing: boolean;
  path: string;
  t: T;
  open: (d: Data, preview?: boolean) => void;
}) {
  const { cat, r } = routeInfo(path),
    c = categories[cat];
  const [filter, setFilter] = useState(0),
    [faves, setFaves] = useState<number[]>([]),
    [saved, setSaved] = useState<Data>();
  useEffect(() => {
    try {
      setFaves(JSON.parse(localStorage.getItem("patrika-likes") || "[]"));
    } catch {}
    draft("get")
      .then(setSaved)
      .catch(() => {});
  }, [path, editing]);
  const favorite = (i: number) => {
    const next = faves.includes(i)
      ? faves.filter((v) => v !== i)
      : [...faves, i];
    setFaves(next);
    try {
      localStorage.setItem("patrika-likes", JSON.stringify(next));
    } catch {}
  };
  const start = (id: number, preview = false, cover = false) =>
    open({ ...sample(cat, id), cover }, preview);
  const names = [
    t("सर्व डिझाइन्स", "All designs"),
    t("पारंपरिक", "Traditional"),
    t("शाही", "Royal"),
    t("फुलांची", "Floral"),
    t("आधुनिक", "Modern"),
    t("फोटोसह", "Photo"),
    t("आवडते", "Favourites"),
  ];
  const icons = [LayoutGrid, ScrollText, Crown, Flower2, Leaf, Camera, Heart];
  // Put portrait designs within reach on narrow screens too.
  const filters = [0, 5, 1, 2, 3, 4, 6];
  const visible = templates.filter(
    (a) =>
      !filter ||
      a.group === filter ||
      (filter === 5 && a.id === 11) ||
      (filter === 4 && !!a.portrait) ||
      (filter === 6 && faves.includes(a.id)),
  );
  const order =
    cat >= 4
      ? [8, 9, 5, 11, 4, 3, 10, 2, 6, 1, 7, 0]
      : cat === 2
        ? [5, 0, 4, 2, 1, 3, 6, 7, 8, 9, 10, 11]
        : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const galleryOrder = [...order];
  galleryOrder.splice(3, 0, 12, 13);
  galleryOrder.splice(8, 0, 14, 15);
  galleryOrder.splice(13, 0, 16, 17);
  visible.sort(
    (a, b) => galleryOrder.indexOf(a.id) - galleryOrder.indexOf(b.id),
  );
  const art = (id: number, cover: boolean) =>
    base + "samples/" + (cover ? "cover" : "card") + id + ".webp";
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
      <main>
        {path === "privacy" ? (
          <article className="narrow intro">
            <h1>{t("गोपनीयता धोरण", "Privacy")}</h1>
            <p>
              {t(
                "पत्रिकेतील मजकूर व फोटो तुमच्या ब्राउझरमध्येच हाताळले जातात. मसुदा जतन केल्यास तो याच उपकरणावर राहतो. आवडते डिझाइन आणि भाषेची निवडही येथेच साठवली जाते. मसुदा हटवण्यासाठी संपादकातील पर्याय वापरा. सर्व स्थानिक माहिती काढण्यासाठी ब्राउझरचा साइट डेटा साफ करा. शेअर करताना तुम्ही निवडलेल्या अ‍ॅपकडे पत्रिका जाते.",
                "Text and photos are processed in your browser. Drafts, language and favourites stay on this device. Delete your draft in the editor or clear site data to remove local information. Sharing transfers your file to the app you choose.",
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
                    {cat
                      ? t("तुमच्या खास सोहळ्यासाठी,", "Celebrate together with")
                      : t("तुमच्या खास दिवसासाठी,", "For your special day,")}
                    <br />
                    <em>
                      {cat
                        ? t(c[1] + " निमंत्रण", c[2] + " invitations")
                        : t("सुंदर मराठी लग्नपत्रिका", "a Marathi wedding card")}
                    </em>
                  </h1>
                  <p>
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
                  </p>
                  <div className="actions">
                    <button className="primary" onClick={() => start(order[0])}>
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
                  {saved && (
                    <button className="restore" onClick={() => open(saved)}>
                      <Save size={16} />
                      {t("जतन केलेला मसुदा उघडा", "Open saved draft")}
                    </button>
                  )}
                </div>
                <div className="fan">
                  {[order[1], order[2], order[0]].map((id) => (
                    <button key={id} onClick={() => start(id, true, !cat)}>
                      <img
                        width="648"
                        height="972"
                        src={
                          !cat
                            ? art(id, true)
                            : base + "samples/" + cat + "-" + id + ".webp"
                        }
                        alt={t(templates[id].mr, templates[id].en)}
                        fetchPriority="high"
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
        <section id="designs" className="wrap gallery">
          <h2>
            <Flourish />
            {cat
              ? t(c[1] + " डिझाइन्स", c[2] + " designs")
              : t("लग्नपत्रिका डिझाइन्स", "Wedding invitation designs")}
            <Flourish />
          </h2>
          <div className="filters">
            {filters.map((i) => {
              const n = names[i];
              const Icon = icons[i];
              return (
                <button
                  aria-pressed={filter === i}
                  key={i}
                  onClick={() => setFilter(i)}
                >
                  <Icon size={18} />
                  {n}
                </button>
              );
            })}
          </div>
          <div className="grid">
            {visible.map(({ id, mr, en }) => (
              <article className="tile" key={id}>
                <button className="thumb" onClick={() => start(id, true)}>
                  <img
                    src={
                      cat
                        ? base + "samples/" + cat + "-" + id + ".webp"
                        : art(id, false)
                    }
                    width="480"
                    height="720"
                    loading="lazy"
                    alt={t(mr, en) + " · " + t(c[1], c[2])}
                  />
                </button>
                <button
                  className="fav"
                  aria-label={t("आवडते", "Favourite") + " " + t(mr, en)}
                  aria-pressed={faves.includes(id)}
                  onClick={() => favorite(id)}
                >
                  <Heart
                    size={20}
                    fill={faves.includes(id) ? "currentColor" : "none"}
                  />
                </button>
                <h3>{t(mr, en)}</h3>
                <div className="choose">
                  <button
                    className="secondary"
                    aria-label={t("पूर्वावलोकन", "Preview") + " " + t(mr, en)}
                    onClick={() => start(id, true)}
                  >
                    <Eye size={19} />
                  </button>
                  <button className="primary" onClick={() => start(id)}>
                    {t("हे डिझाइन निवडा", "Use this design")}
                  </button>
                </div>
              </article>
            ))}
          </div>
          {!visible.length && (
            <p>
              {t(
                "डिझाइनवरील हृदय दाबून ते आवडीच्या यादीत जतन करा.",
                "Tap the heart on a design to save it here.",
              )}
            </p>
          )}
        </section>
        {path && categories.some((a) => a[0] === path) && (
          <article className="narrow">
            <h2>{t(c[1] + " मजकूर नमुना", c[2] + " invitation sample")}</h2>
            <blockquote lang="mr">
              {c[3]} · सस्नेह निमंत्रण{"\n"}
              {cat < 4 ? "आदित्य आणि सायली" : c[4]} {c[5]} रविवार, दिनांक १४
              फेब्रुवारी २०२७ रोजी दुपारी १२ वाजून ३५ मिनिटांनी संपन्न होणार आहे.{"\n"}
              {c[6]}
            </blockquote>
            <button className="secondary" onClick={() => start(order[0])}>
              {t("हा नमुना वापरा", "Use this wording")}
            </button>
          </article>
        )}
        <section className="how" id="how">
          <div className="wrap">
            <h2>
              {t(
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
          <h2>{t("निमंत्रण प्रकार", "Invitation types")}</h2>
          <div className="links">
            {categories.map((x) => (
              <a key={x[0]} href={base + x[0] + "/"}>
                {t(x[1], x[2])}
              </a>
            ))}
          </div>
          <h2>{t("लग्नपत्रिकेसाठी मजकूर", "Wording for your invitation")}</h2>
          {readings.map((x) => (
            <details key={x[0]}>
              <summary>{t(x[1], x[2])}</summary>
              {guide(x)}
              <a href={base + x[0] + "/"}>
                {t("नमुना व डिझाइन्स पाहा", "See sample and designs")}
              </a>
            </details>
          ))}
          <h2 id="faq">
            {t("वारंवार विचारले जाणारे प्रश्न", "Frequently asked questions")}
          </h2>
          {faqs.map((x) => (
            <details key={x[0]}>
              <summary>{t(x[0], x[2])}</summary>
              <p>{t(x[1], x[3])}</p>
            </details>
          ))}
        </section>
      </main>
      <footer>
        <div className="wrap">
          <Logo />
          <div className="links">
            {[
              ["calendar/", "मराठी दिनदर्शिका", "Marathi calendar"],
              ["biodata/", "लग्नाचा बायोडाटा", "Marriage biodata"],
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
            <a href={base + "privacy/"}>{t("गोपनीयता धोरण", "Privacy")}</a>
            <a href="https://marathit.in/contact-us/">
              {t("आमच्याशी संपर्क", "Contact us")}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
