import { Data, dateText, timeText, digits, validMap } from "./data";
import { setting } from "./stories";

type Row = [string, number];
export type Scene = {
  title: string;
  image: string;
  effect: number;
  rows: Row[];
  inset?: "ganesh" | "photos" | "qr";
};
const list = (...values: string[]) => values.filter(Boolean).join(" ");
export function scenes(d: Data) {
  const { venue, couple, effect } = setting(d.id);
  const show = (key: string) => !d.hide.includes(key);
  const pair = d.cat < 4;
  const opening = show("start");
  const names = [
    show("groom") ? d.groom : "",
    show("bride") && pair ? d.bride : "",
  ]
    .filter(Boolean)
    .join(" " + (d.cover ? d.coverJoin : d.join) + " ");
  const date = (s: string) => dateText(s).replace("दिनांक ", "");
  const result: Scene[] = [];
  const add = (
    title: string,
    image: string,
    fx: number,
    items: Row[],
    inset?: Scene["inset"],
  ) => {
    const rows = items
      .filter(([value]) => value.trim())
      .map(([v, size]): Row => [digits(v.trim(), d.western), size]);
    if (rows.length || inset)
      result.push({ title, image, effect: fx, rows, inset });
  };
  const heading = opening ? d.heading : "";
  const hero = pair ? couple : venue;
  add(heading || names, hero, effect, [
    [heading, 50],
    [names, 79],
    [show("date") ? date(d.date) : "", 33],
  ]);
  const photos = show("photos") && Object.keys(d.photos).length > 0;
  if (!d.cover) {
    const family: Row[] = [];
    if (show("groom"))
      family.push(
        [list(d.gprefix, d.groom), 50],
        [
          pair
            ? list(
                [d.gm, d.gf].filter(Boolean).join(" व "),
                d.gs,
                d.gv,
                d.gmore,
              )
            : d.detail,
          30,
        ],
      );
    if (pair && show("bride"))
      family.push(
        [list(d.bprefix, d.bride), 50],
        [
          list([d.bm, d.bf].filter(Boolean).join(" व "), d.bs, d.bv, d.bmore),
          30,
        ],
      );
    add(
      "निमंत्रण",
      venue,
      52,
      [
        [d.guest, 32],
        [opening ? d.open : "", 32],
        [opening ? d.verse : "", 29],
        [opening ? d.intro : "", 46],
        ...family,
      ],
      opening && d.ganesh ? "ganesh" : undefined,
    );
  }
  if (photos) add("छायाचित्रे", venue, effect, [[names, 68]], "photos");
  const after: Scene[] = [];
  if (!d.cover && show("events"))
    for (const e of d.events) {
      const reception = /स्वागत|भोजन|reception|dinner/i.test(e.name);
      const [image, fx]: [string, number] = /हळ|हल्द|haldi/i.test(e.name)
        ? ["haldi", 55]
        : /मेह|मेंदी|meh[ea]?ndi/i.test(e.name)
          ? ["mehendi", 64]
          : /संगीत|sangeet|dance/i.test(e.name)
            ? ["sangeet", 66]
            : reception
              ? [d.id === 70 ? "lake" : "palace", 54]
              : [venue, effect];
      const before = result.length;
      add(e.name || "कार्यक्रम", image, fx, [
        [e.name, 66],
        [date(e.date), 36],
        [timeText(e.time), 36],
        [e.place, 39],
      ]);
      if (reception && result.length > before) after.push(result.pop()!);
    }
  if (show("date"))
    add(
      d.placeTitle || "मुहूर्त",
      venue,
      effect,
      [
        [d.cover ? heading : d.together || heading, 56],
        [d.when || date(d.date), 39],
        [d.cover || d.when ? "" : timeText(d.time, d.period), 36],
        [d.cover ? "" : d.ending, 29],
        [d.cover ? "" : d.placeTitle, 30],
        [d.place, 49],
        [d.address, 34],
      ],
      !d.cover && d.qr && validMap(d.map) ? "qr" : undefined,
    );
  result.push(...after);
  if (!d.cover && show("host"))
    add("निमंत्रक", hero, effect, [
      [d.message, 39],
      [d.from, 30],
      [d.host, 42],
      [d.family, 46],
      [d.phone, 32],
      [d.request, 30],
      [d.closing, 36],
    ]);
  if (!result.length) result.push({ title: "", image: hero, effect, rows: [] });
  return result;
}
