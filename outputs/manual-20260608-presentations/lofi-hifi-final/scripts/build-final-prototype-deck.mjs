import pptxgen from "/Users/yichen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/pptxgenjs/dist/pptxgen.cjs.js";

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Group 2";
pptx.subject = "UX final presentation: Lo-fi and Hi-fi prototype iteration";
pptx.title = "Yue Sheng Final Lo-Fi & Hi-Fi Prototype";
pptx.company = "UX Design";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US",
};
pptx.defineLayout({ name: "LAYOUT_WIDE", width: 13.333, height: 7.5 });
pptx.layout = "LAYOUT_WIDE";

const C = {
  navy: "062B4F",
  blue: "4F82B7",
  lightBlue: "EAF2FA",
  paleBlue: "F5F8FC",
  rose: "F8E3E1",
  clay: "C98772",
  gray: "75879B",
  ink: "17253A",
  white: "FFFFFF",
  line: "DCE6F0",
  gold: "F7C85F",
};

const img = {
  poster: "/Users/yichen/Desktop/截圖 2026-06-08 清晨6.55.39.png",
  home: "/Users/yichen/Desktop/截圖 2026-06-08 清晨6.59.59.png",
  search: "/Users/yichen/Desktop/截圖 2026-06-08 清晨7.00.02.png",
  browse: "/Users/yichen/Desktop/截圖 2026-06-08 清晨7.00.05.png",
  play: "/Users/yichen/Desktop/截圖 2026-06-08 清晨7.00.08.png",
  extra: "/Users/yichen/Desktop/截圖 2026-06-08 清晨7.04.23.png",
  newHome: "/Users/yichen/Desktop/截圖 2026-06-08 上午8.55.57.png",
  voice: "/Users/yichen/Desktop/截圖 2026-06-08 上午8.56.07.png",
  catalog: "/Users/yichen/Desktop/截圖 2026-06-08 上午8.57.18.png",
  songList: "/Users/yichen/Desktop/截圖 2026-06-08 上午8.57.57.png",
  player: "/Users/yichen/Desktop/截圖 2026-06-08 上午8.58.31.png",
  ktv: "/Users/yichen/Desktop/截圖 2026-06-08 上午8.58.45.png",
  invite: "/Users/yichen/Desktop/截圖 2026-06-08 上午8.59.01.png",
};

function addBg(slide) {
  slide.background = { color: C.white };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 7.5,
    fill: { color: C.white },
    line: { color: C.white },
  });
  slide.addShape(pptx.ShapeType.arc, {
    x: 11.9,
    y: -0.55,
    w: 1.45,
    h: 1.45,
    adjustPoint: 0.35,
    line: { color: "CBD9E5", transparency: 100 },
    fill: { color: "CBD9E5", transparency: 15 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 10.86,
    y: 0.63,
    w: 1.0,
    h: 1.0,
    fill: { color: "89A1B8", transparency: 8 },
    line: { color: "89A1B8", transparency: 100 },
  });
}

function title(slide, eyebrow, main, subtitle) {
  slide.addText(eyebrow, {
    x: 0.72,
    y: 0.48,
    w: 5.0,
    h: 0.22,
    fontFace: "Aptos",
    fontSize: 10,
    bold: true,
    color: C.navy,
    charSpace: 1.2,
  });
  slide.addText(main, {
    x: 0.72,
    y: 0.88,
    w: 7.2,
    h: 0.75,
    fontFace: "Georgia",
    fontSize: 34,
    color: C.navy,
    margin: 0,
    breakLine: false,
    fit: "shrink",
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.74,
      y: 1.75,
      w: 10.8,
      h: 0.7,
      fontFace: "Aptos",
      fontSize: 20,
      bold: true,
      color: C.navy,
      margin: 0,
      fit: "shrink",
    });
  }
}

function pill(slide, text, x, y, w, color = C.lightBlue) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.38,
    rectRadius: 0.07,
    fill: { color },
    line: { color, transparency: 100 },
  });
  slide.addText(text, {
    x: x + 0.12,
    y: y + 0.07,
    w: w - 0.24,
    h: 0.18,
    fontSize: 9.5,
    bold: true,
    color: C.navy,
    margin: 0,
    fit: "shrink",
  });
}

function card(slide, x, y, w, h, fill = C.lightBlue) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    fill: { color: fill },
    line: { color: fill },
  });
}

function bulletList(slide, items, x, y, w, fontSize = 14, color = C.ink, gap = 0.33) {
  items.forEach((item, i) => {
    slide.addText("•", {
      x,
      y: y + i * gap,
      w: 0.18,
      h: 0.18,
      fontSize,
      bold: true,
      color: C.blue,
      margin: 0,
    });
    slide.addText(item, {
      x: x + 0.25,
      y: y + i * gap - 0.01,
      w: w - 0.25,
      h: 0.28,
      fontSize,
      color,
      margin: 0,
      fit: "shrink",
      breakLine: false,
    });
  });
}

function sectionCard(slide, n, heading, body, x, y, w, h) {
  card(slide, x, y, w, h);
  slide.addText(n.padStart(2, "0"), {
    x: x + 0.22,
    y: y + 0.22,
    w: 0.72,
    h: 0.42,
    fontFace: "Georgia",
    fontSize: 28,
    color: C.navy,
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: x + 1.08,
    y: y + 0.16,
    w: 0,
    h: h - 0.32,
    line: { color: C.blue, width: 0.8 },
  });
  slide.addText(heading, {
    x: x + 1.32,
    y: y + 0.22,
    w: w - 1.55,
    h: 0.32,
    fontSize: 17,
    bold: true,
    color: C.ink,
    margin: 0,
    fit: "shrink",
  });
  bulletList(slide, body, x + 1.36, y + 0.7, w - 1.52, 11.5, C.ink, 0.28);
}

function imageBox(slide, path, x, y, w, h, label) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.05,
    fill: { color: C.paleBlue },
    line: { color: C.line, width: 1 },
  });
  slide.addImage({ path, x: x + 0.08, y: y + 0.08, w: w - 0.16, h: h - 0.16 });
  if (label) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.14,
      y: y + 0.15,
      w: 1.35,
      h: 0.28,
      rectRadius: 0.04,
      fill: { color: C.navy, transparency: 8 },
      line: { color: C.navy, transparency: 100 },
    });
    slide.addText(label, {
      x: x + 0.25,
      y: y + 0.21,
      w: 1.15,
      h: 0.12,
      fontSize: 8,
      bold: true,
      color: C.white,
      margin: 0,
    });
  }
}

function phoneShot(slide, path, x, y, h, label) {
  const w = h * (686 / 1474);
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.line, width: 1 },
  });
  slide.addImage({ path, x: x + 0.04, y: y + 0.04, w: w - 0.08, h: h - 0.08 });
  if (label) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.1,
      y: y + 0.12,
      w: 1.3,
      h: 0.28,
      rectRadius: 0.04,
      fill: { color: C.navy, transparency: 5 },
      line: { color: C.navy, transparency: 100 },
    });
    slide.addText(label, {
      x: x + 0.2,
      y: y + 0.18,
      w: 1.05,
      h: 0.14,
      fontSize: 8,
      bold: true,
      color: C.white,
      margin: 0,
      fit: "shrink",
    });
  }
}

function footer(slide, n) {
  slide.addText(`Group 2 · Yue Sheng KTV · ${n}`, {
    x: 0.72,
    y: 7.05,
    w: 4.0,
    h: 0.2,
    fontSize: 8,
    color: C.gray,
    margin: 0,
  });
}

// Slide 1
{
  const s = pptx.addSlide();
  addBg(s);
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: C.paleBlue }, line: { color: C.paleBlue } });
  s.addText("Yue Sheng KTV", { x: 0.82, y: 0.85, w: 6.4, h: 0.42, fontSize: 18, bold: true, color: C.blue, margin: 0 });
  s.addText("Lo-Fi to Hi-Fi Prototype Iteration", {
    x: 0.78,
    y: 1.42,
    w: 7.1,
    h: 1.5,
    fontFace: "Georgia",
    fontSize: 39,
    color: C.navy,
    margin: 0,
    fit: "shrink",
  });
  s.addText("How user feedback shaped a senior-friendly online KTV experience", {
    x: 0.82,
    y: 3.08,
    w: 6.4,
    h: 0.52,
    fontSize: 17,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  bulletList(s, [
    "Target users: older adults who enjoy nostalgic songs",
    "Core need: find songs even with incomplete memory",
    "Final focus: natural prototype testing in Gather Town",
  ], 0.85, 3.95, 5.9, 13, C.ink, 0.42);
  imageBox(s, img.home, 7.65, 0.86, 4.9, 5.45, "HI-FI PROTOTYPE");
  footer(s, "Final Presentation");
}

// Slide 2
{
  const s = pptx.addSlide();
  addBg(s);
  title(s, "01 · LO-FI MODEL", "Initial Prototype Concept", "The first model explored how older adults could find songs and enter a KTV-like singing flow.");
  imageBox(s, img.poster, 0.75, 2.55, 5.35, 3.85, "REFERENCE / LO-FI");
  sectionCard(s, "1", "User goal", ["Find a song quickly", "Sing along with clear lyrics"], 6.45, 2.55, 5.85, 1.18);
  sectionCard(s, "2", "Initial flow", ["Home → Search or Browse", "Song page → Playing → KTV mode"], 6.45, 3.95, 5.85, 1.18);
  sectionCard(s, "3", "Design direction", ["Large text and clear icons", "Low operation effort for older adults"], 6.45, 5.35, 5.85, 1.18);
  footer(s, "01");
}

// Slide 3
{
  const s = pptx.addSlide();
  addBg(s);
  title(s, "02 · USER FEEDBACK", "What Worked and What Needed Improvement", "Midterm feedback helped us decide which parts to preserve and which parts needed clearer interaction.");
  card(s, 0.75, 2.52, 5.8, 3.85, "F0F7F2");
  s.addText("Positive Findings / Keep", { x: 1.05, y: 2.82, w: 4.8, h: 0.35, fontSize: 19, bold: true, color: "2F6847", margin: 0 });
  bulletList(s, [
    "Large text and clear icons fit elderly users",
    "Simple and intuitive interface",
    "KTV mode creates atmosphere",
    "Multiple search methods feel creative",
  ], 1.08, 3.38, 4.8, 13, C.ink, 0.48);
  card(s, 6.78, 2.52, 5.8, 3.85, "FFF3F1");
  s.addText("Main Problems / Fix", { x: 7.08, y: 2.82, w: 4.8, h: 0.35, fontSize: 19, bold: true, color: "A14F45", margin: 0 });
  bulletList(s, [
    "Melody search was not clear enough",
    "KTV playback state was confusing",
    "AI relationship was not obvious",
    "Some flows felt incomplete or too similar to music apps",
  ], 7.11, 3.38, 4.8, 13, C.ink, 0.48);
  footer(s, "02");
}

// Slide 4
{
  const s = pptx.addSlide();
  addBg(s);
  title(s, "03 · REVISION PLAN", "Feedback-to-Design Decisions", "We translated repeated user comments into specific interface changes.");
  const rows = [
    ["Melody search unclear", "Users suggested labeling hum-to-search", "Rename to Hum to Search; add microphone icon and usage hints"],
    ["Playback state confusing", "Users asked what the play button does", "Add progress bar, synced lyrics, and clearer play/pause state"],
    ["AI connection unclear", "Users asked how AI is related", "Add AI helper and recommendation explanations"],
    ["UI slightly complex", "Buttons felt small for older users", "Increase button size and reduce visual density"],
    ["Lack of differentiation", "Some felt it looked like a music platform", "Emphasize senior-friendly nostalgic KTV experience"],
  ];
  const xs = [0.75, 4.18, 7.38];
  const ws = [3.1, 2.85, 4.95];
  ["Key Issue", "Evidence", "Revision Action"].forEach((h, i) => {
    card(s, xs[i], 2.35, ws[i], 0.45, i === 2 ? "DFECF8" : C.lightBlue);
    s.addText(h, { x: xs[i] + 0.14, y: 2.48, w: ws[i] - 0.25, h: 0.14, fontSize: 10.5, bold: true, color: C.navy, margin: 0 });
  });
  rows.forEach((r, row) => {
    const y = 2.92 + row * 0.72;
    xs.forEach((x, i) => {
      s.addShape(pptx.ShapeType.roundRect, {
        x,
        y,
        w: ws[i],
        h: 0.56,
        rectRadius: 0.03,
        fill: { color: row % 2 === 0 ? C.paleBlue : C.white },
        line: { color: C.line, width: 0.5 },
      });
      s.addText(r[i], {
        x: x + 0.13,
        y: y + 0.08,
        w: ws[i] - 0.25,
        h: 0.36,
        fontSize: 8.8,
        bold: i === 0,
        color: C.ink,
        margin: 0,
        fit: "shrink",
      });
    });
  });
  footer(s, "03");
}

// Slide 5
{
  const s = pptx.addSlide();
  addBg(s);
  title(s, "04 · HI-FI HOME & VOICE SEARCH", "Lower-Effort Song Finding", "The revised home page turns feedback about unclear melody search into a voice-first interaction.");
  phoneShot(s, img.newHome, 0.8, 2.0, 4.78, "HOME");
  phoneShot(s, img.voice, 3.25, 2.0, 4.78, "VOICE SEARCH");
  card(s, 6.05, 2.05, 6.3, 4.6);
  s.addText("Design Response", { x: 6.42, y: 2.42, w: 4.5, h: 0.35, fontSize: 19, bold: true, color: C.navy, margin: 0 });
  bulletList(s, [
    "Voice-first CTA reduces typing effort for older users",
    "Supports speaking, humming, and typed search as alternatives",
    "Large microphone target makes the main action obvious",
    "Social live banner introduces the KTV-with-friends concept early",
  ], 6.45, 3.05, 5.15, 13, C.ink, 0.45);
  pill(s, "Addresses: unclear Melody search + small controls", 6.42, 5.68, 3.9, "FFF1E7");
  pill(s, "Expected impact: faster song discovery with less hesitation", 6.42, 6.12, 4.4, "E7F7EF");
  footer(s, "04");
}

// Slide 6
{
  const s = pptx.addSlide();
  addBg(s);
  title(s, "05 · SONG CATALOG & RECOMMENDATION", "Nostalgic Discovery with Clear Categories", "The catalog strengthens product differentiation by making old-song discovery feel closer to a familiar KTV songbook.");
  phoneShot(s, img.catalog, 0.78, 2.0, 4.78, "CATALOG");
  phoneShot(s, img.songList, 3.23, 2.0, 4.78, "SONG LIST");
  sectionCard(s, "1", "KTV-style catalog", ["Weekly popular, nostalgic classics, and curated picks", "Singer cards help users browse by familiar names"], 5.92, 2.08, 6.35, 1.25);
  sectionCard(s, "2", "AI-supported recommendation", ["Golden-song labels communicate why songs are suggested", "Recommendation list feels purposeful, not generic"], 5.92, 3.62, 6.35, 1.25);
  sectionCard(s, "3", "Recognition over recall", ["Song cards show title, singer, year, and a large play button", "Users can choose without remembering exact titles"], 5.92, 5.16, 6.35, 1.25);
  footer(s, "05");
}

// Slide 7
{
  const s = pptx.addSlide();
  addBg(s);
  title(s, "06 · PLAYBACK, KTV MODE & REMOTE SINGING", "From Listening to Singing Together", "The final flow makes playback state clearer and turns solo singing into a shared remote KTV experience.");
  phoneShot(s, img.player, 0.7, 2.05, 4.62, "PLAYER");
  phoneShot(s, img.ktv, 2.93, 2.05, 4.62, "KTV MODE");
  phoneShot(s, img.invite, 5.16, 2.05, 4.62, "INVITE");
  card(s, 7.72, 2.12, 4.75, 4.4);
  s.addText("Key Improvements", { x: 8.05, y: 2.46, w: 3.5, h: 0.32, fontSize: 19, bold: true, color: C.navy, margin: 0 });
  bulletList(s, [
    "Progress bar and play/pause state clarify playback control",
    "Auto-scrolling lyrics support casual sing-along behavior",
    "KTV mode highlights the current lyric with stronger focus",
    "Invite flow lets friends join through LINE or mobile message",
  ], 8.08, 3.05, 3.85, 12.5, C.ink, 0.43);
  pill(s, "Addresses: unclear play button + request for dynamic lyrics", 8.04, 5.74, 3.9, "FFF1E7");
  pill(s, "Differentiation: senior-friendly remote KTV, not just music streaming", 8.04, 6.16, 4.15, "E7F7EF");
  footer(s, "06");
}

// Slide 8
{
  const s = pptx.addSlide();
  addBg(s);
  title(s, "07 · VISITOR TASK", "Task Scenario for Final Presentation", "Visitors should complete the task first so we can observe natural interaction before explaining the design.");
  card(s, 0.85, 2.25, 6.0, 3.85, "FFF7E4");
  s.addText("Scenario", { x: 1.18, y: 2.58, w: 2.8, h: 0.32, fontSize: 20, bold: true, color: C.navy, margin: 0 });
  s.addText("You want to sing an old song from childhood, but you only remember part of the melody. Use the prototype to find the song, play it, enter KTV mode, and save it to Favorites.", {
    x: 1.18,
    y: 3.05,
    w: 5.25,
    h: 0.95,
    fontSize: 15,
    color: C.ink,
    margin: 0,
    breakLine: false,
    fit: "shrink",
  });
  bulletList(s, [
    "Use Hum to Search to find a song",
    "Open one search result",
    "Play the song and enter KTV Mode",
    "Add the song to Favorites",
  ], 1.2, 4.38, 5.1, 13, C.ink, 0.38);
  card(s, 7.25, 2.25, 5.2, 3.85);
  s.addText("Booth Materials", { x: 7.58, y: 2.58, w: 3.8, h: 0.32, fontSize: 20, bold: true, color: C.navy, margin: 0 });
  bulletList(s, [
    "Poster or slide deck: design evolution and iteration",
    "Short project intro video: problem, solution, semester progress",
    "Hi-Fi prototype link: working link for visitors",
    "Task scenario: observe before explaining the design",
  ], 7.6, 3.25, 4.35, 12.2, C.ink, 0.42);
  s.addShape(pptx.ShapeType.roundRect, { x: 9.88, y: 5.42, w: 1.48, h: 1.08, rectRadius: 0.05, fill: { color: C.white }, line: { color: C.navy, width: 1.2, dash: "dash" } });
  s.addText("QR / Link", { x: 10.12, y: 5.86, w: 1.0, h: 0.16, fontSize: 10, bold: true, color: C.navy, margin: 0, align: "center" });
  footer(s, "07");
}

const output = "/Users/yichen/Desktop/remix_-樂聲-ktv/outputs/manual-20260608-presentations/lofi-hifi-final/output/yue-sheng-final-lofi-hifi-prototype-updated.pptx";
await pptx.writeFile({ fileName: output });
console.log(output);
