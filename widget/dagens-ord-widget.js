// Dagens Ord – widget til iPhone-hjemskærmen via appen Scriptable (gratis i App Store).
//
// Sådan gør du:
// 1. Installer Scriptable fra App Store.
// 2. Åbn Scriptable, tryk på + og indsæt hele denne fil. Giv scriptet navnet "Dagens Ord".
// 3. Ret SITE herunder til adressen på din Dagens Ord-app.
// 4. Hold fingeren på hjemskærmen → + → Scriptable → vælg lille eller mellem størrelse.
// 5. Tryk på widgetten mens du redigerer → Script: "Dagens Ord". Færdig.
//
// Widgetten viser Casandras nyeste ord og opdaterer sig selv et par gange om dagen.
// Skriv "en" i feltet "Parameter" på widgetten for at få de engelske ord.

const SITE = 'https://DIT-SITE.netlify.app';

const C = { bg: new Color('#FDF0D5'), red: new Color('#780000'), navy: new Color('#003049'), soft: new Color('#4D6F86') };
const lang = (args.widgetParameter || 'da').trim().toLowerCase() === 'en' ? 'en' : 'da';

async function loadWord() {
  const fm = FileManager.local();
  const cachePath = fm.joinPath(fm.cacheDirectory(), `dagensord-${lang}.json`);
  try {
    const req = new Request(`${SITE}/.netlify/functions/words?lang=${lang}`);
    req.timeoutInterval = 10;
    const data = await req.loadJSON();
    if (Array.isArray(data.words) && data.words.length) {
      fm.writeString(cachePath, JSON.stringify(data.words[0]));
      return data.words[0];
    }
  } catch (e) {}
  if (fm.fileExists(cachePath)) return JSON.parse(fm.readString(cachePath));
  return null;
}

const word = await loadWord();
const w = new ListWidget();
w.backgroundColor = C.bg;
w.setPadding(14, 16, 14, 16);
w.url = SITE;
w.refreshAfterDate = new Date(Date.now() + 6 * 3600 * 1000);

const label = w.addText(lang === 'en' ? 'WORD OF THE DAY' : 'DAGENS ORD');
label.font = Font.semiboldSystemFont(10);
label.textColor = C.soft;
w.addSpacer(6);

if (!word) {
  const t = w.addText('Kunne ikke hente ordet');
  t.font = Font.systemFont(13);
  t.textColor = C.navy;
} else {
  const big = config.widgetFamily !== 'small';
  const title = w.addText(word.word);
  title.font = new Font('Georgia', big ? 30 : 24);
  title.textColor = C.red;
  title.minimumScaleFactor = 0.5;
  title.lineLimit = 1;
  if (word.def) {
    w.addSpacer(4);
    const def = w.addText(word.def);
    def.font = new Font('Georgia', big ? 14 : 12);
    def.textColor = C.navy;
    def.lineLimit = big ? 3 : 4;
  }
}
w.addSpacer();

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
