// Builds README.md and every picture in profile/images. Edit the content below, then run: node profile/build.mjs
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const site = "https://ahadali.netlify.app";
const pulls = (q) => `https://github.com/search?q=${encodeURIComponent(`is:pr ${q} org:voiceyBill`)}&type=pullrequests`;

const me = {
  name: "Ahad Ali",
  role: "Full Stack AI Engineer building voice agents that answer real calls.",
  now: ["Open sourcing", "Mentoring students", "Building agents", "Working on PetClub"],
  facts: [
    ["5+", "voice agents in production"],
    ["$80k+", "a month handled for 1,500+ PetClub users"],
    ["68", "PRs merged or reviewed in VoiceyBill"],
    ["60+", "students mentored and supported"],
  ],
};

const sections = [
  {
    title: "Work", sub: "Live products at Televet.",
    rows: [
      { id: "calljess", name: "CallJess", line: "An AI receptionist that answers the phone for vet clinics", url: "https://calljess.ai", points: ["Built 5+ production agents that answer calls, manage bookings and hand over to staff.", "Connected ezyVet, Covetrus Ascend, RxWorks, OpenVPMS and PetBooqz, so calls book straight into the live diary.", "Set up checks every 15 minutes, with alerts when a transfer or booking fails."], tech: ["Retell AI", "OpenAI", "Python", "FastAPI", "Twilio", "React", "Postgres", "AWS"] },
      { id: "petclub", name: "PetClub", line: "Pet health plans, memberships and payments in one place", url: "https://thepetclub.com.au", points: ["Handles $80k+ in payments a month, with failed ones followed up and recovered.", "Serves 1,500+ users, with pets, plans and payment cards in one place.", "Brings practices on with clients, plans and running subscriptions already linked."], tech: ["Django", "Python", "Postgres", "Next.js", "TypeScript", "Stripe", "three.js", "AWS"] },
    ],
  },
  {
    title: "Open source", sub: "Contributors mentored, pull requests reviewed, and code shipped.",
    rows: [
      { id: "voiceybill", name: "VoiceyBill", line: "Voice expense tracker: API, website and mobile app", when: "24 merged, 44 reviewed", url: "https://github.com/voiceyBill", points: ["Moved the API from Express to NestJS, and from MongoDB to Postgres.", "Reviewed 44 pull requests from 12 contributors, across the API, website and mobile app.", "Mentored new contributors from their first issue to a merged change."], tech: ["NestJS", "Postgres", "React", "React Native", "TypeScript"],
        links: [["24 merged", pulls("is:merged author:ahadalireach")], ["44 reviewed", pulls("reviewed-by:ahadalireach -author:ahadalireach")], ["Express to NestJS", "https://github.com/voiceyBill/voiceyBill-server/pull/165"], ["MongoDB to Postgres", "https://github.com/voiceyBill/voiceyBill-server/pull/179"]] },
      { id: "voxbento", name: "VoxBento", line: "AI interpretation platform by FOSSASIA", when: "1 merged, 3 open", url: "https://github.com/fossasia/voxbento", points: ["Fixed the first AI voice sentence being dropped after a restart.", "Open: speech made only for listeners who want audio, portal log messages with a time and level, caption choices kept in the listener link."],
        links: [["1 merged", "https://github.com/fossasia/voxbento/pulls?q=is%3Apr+author%3Aahadalireach+is%3Amerged"], ["3 open", "https://github.com/fossasia/voxbento/pulls?q=is%3Apr+author%3Aahadalireach+is%3Aopen"]] },
      { id: "arnstack", name: "Arnstack", line: "Engineering system for coding agents by FOSSASIA", when: "2 merged, 3 open", url: "https://github.com/fossasia/arnstack", points: ["Two Windows fixes shipped in v1.2.0: the test suite no longer hangs, and saved prompts survive two hooks finishing at once.", "Open: checks kept valid when Git rewrites line endings, batch file launchers on Windows, test runs kept out of the real user profile."],
        links: [["2 merged", "https://github.com/fossasia/arnstack/pulls?q=is%3Apr+author%3Aahadalireach+is%3Amerged"], ["3 open", "https://github.com/fossasia/arnstack/pulls?q=is%3Apr+author%3Aahadalireach+is%3Aopen"]] },
    ],
  },
  {
    title: "Mentoring", sub: "Live sessions, free on YouTube.", more: ["Many more on YouTube", "https://www.youtube.com/playlist?list=PL_yEmchnldCM1CltEJXiZBqbFE417wxOv"],
    rows: [{ id: "devweekends", name: "Dev Weekends", line: "Mentor, volunteer", when: "Mar 2026 – Present", url: "https://devweekends.com", points: ["Mentoring 20+ students in a 30K+ non-profit engineering community.", "Guiding them from fundamentals to solving problems on their own."] }],
    cards: [
      { id: "talk-binary-search-2", name: "Modified binary search, part 2", play: true, url: "https://www.youtube.com/watch?v=KQdAbMKFbnw", text: "More LeetCode problems, carrying on from part one." },
      { id: "talk-binary-search", name: "Modified binary search", play: true, url: "https://www.youtube.com/watch?v=-isq3tPlECI", text: "Adapting binary search to problems where the plain version doesn't fit." },
      { id: "talk-sliding-window-2", name: "Sliding window, part 2", play: true, url: "https://www.youtube.com/watch?v=JhTpMbbW_D8", text: "More LeetCode problems, carrying on from part one." },
      { id: "talk-sliding-window", name: "Sliding window", play: true, url: "https://www.youtube.com/watch?v=cV7Ma7Xiq1Y", text: "Solving problems with one moving window instead of nested loops." },
    ],
  },
  {
    title: "University projects", sub: "Built while studying, to learn by shipping.",
    cards: [
      { id: "kisanbazar", name: "KisanBazar", url: "https://github.com/ahadalireach/kisanbazar", text: "Farmers sell directly to buyers. Built in five hours, first of 20+ hackathon teams." },
      { id: "medeaz", name: "MedEaz", url: "https://github.com/ahadalireach/medeaz", text: "Doctors speak a prescription in English or Urdu and it becomes a record." },
      { id: "learneazy", name: "Learneazy", url: "https://github.com/ahadalireach/learneazy", text: "Sell courses online, with protected video and Stripe payments." },
    ],
  },
];

// Chirpling draws the same mascot from the same name. The picture comes live from its image API,
// and a click opens the site with this name filled in, so a visitor can make their own.
const chirpling = "https://chirpling.vercel.app";
const mascot = { seed: "ahadalireach", label: "Get your own mascot" };

const connect = [["Portfolio", null, site], ["Resume", "file", `${site}/assets/ahad-ali-resume.pdf`], ["LinkedIn", "linkedin", "https://linkedin.com/in/ahadalireach"], ["X", "x", "https://x.com/ahadalireach"], ["Medium", "medium", "https://medium.com/@ahadalireach"], ["Email", "mail", "mailto:ahadali.reach@gmail.com"]];

const icons = { OpenAI: "i-openai", Python: "i-python", FastAPI: "i-fastapi", Twilio: "i-twilio", React: "i-react", "React Native": "i-react", Postgres: "i-postgres", AWS: "i-aws", Django: "i-django", "Next.js": "i-next", TypeScript: "i-ts", Stripe: "i-stripe", "three.js": "i-three", NestJS: "i-nestjs" };
const pictures = { "Retell AI": "logo-retell" };

// ---------------------------------------------------------------- drawing

// Cards have no background, so they take the colour of whichever GitHub theme the visitor uses.
// Only the text, lines and icons change between light and dark.
const looks = {
  light: { name: "light", ink: "#1f2328", soft: "#59636e", rule: "#d1d9e0", green: "#1a7f37", fill: "#818b981f", onInk: "#ffffff" },
  dark: { name: "dark", ink: "#f0f6fc", soft: "#9da7b3", rule: "#656c7666", green: "#3fb950", fill: "#656c7633", onInk: "#1f2328" },
};
const here = new URL("./", import.meta.url);
const source = (f) => readFileSync(new URL(`source/${f}`, here));
const b64 = (f) => source(f).toString("base64");
const font = b64("space-grotesk.woff2");
const letters = JSON.parse(source("letter-widths.json"));
const symbols = Object.fromEntries([...source("icons.svg").toString().matchAll(/<symbol id="([^"]+)" viewBox="([^"]+)">([\s\S]*?)<\/symbol>/g)].map((m) => [m[1], m[3]]));

const safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const wide = (s, size) => ([...s].reduce((sum, ch) => sum + (letters[ch] ?? 60), 0) * size) / 100;
const wrap = (s, size, max) => {
  const lines = [""];
  for (const word of s.split(" ")) {
    const next = `${lines.at(-1)} ${word}`.trim();
    if (wide(next, size) > max && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
};
/** Same number of lines, but evened out, so no word is left alone. */
const even = (s, size, max) => {
  const count = wrap(s, size, max).length;
  let to = max;
  while (to > 40 && wrap(s, size, to - 4).length === count) to -= 4;
  return wrap(s, size, to);
};
const text = (x, y, size, fill, s, more = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${more}>${safe(s)}</text>`;
const strong = 'font-weight="500"';
const block = (x, y, size, gap, fill, lines) => lines.map((l, i) => text(x, y + i * gap, size, fill, l)).join("");
const image = (f, x, y, w, h, r) => `<clipPath id="c-${f}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="data:image/webp;base64,${b64(`${f}.webp`)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMin slice" clip-path="url(#c-${f})"/>`;
const symbol = (id, x, y, size, c) => {
  let art = symbols[id];
  // Black and deep brand colours are lifted so they show on a dark page.
  if (c.name === "dark") art = art.replace(/fill="#(000|101010)"/g, `fill="${c.ink}"`).replace(/#0c4b33/g, "#44b78b").replace(/#635bff/g, "#8b85ff").replace(/#4169e1/g, "#7b9bff");
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24">${art}</svg>`;
};
const lineIcon = (id, x, y, size, colour) => `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${colour}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${symbols[id]}</svg>`;
const page = (w, h, body, css = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><style>@font-face{font-family:G;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:300 700}text{font-family:G,system-ui,sans-serif}${css}</style>${body}</svg>\n`;
const sheet = (w, h, c) => `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="16" fill="none" stroke="${c.rule}"/>`;

/** A voice wave in small squares. It fades in from the left and skips any square that would sit behind text. */
const wave = (w, h, mid, tall, from, behindText) => {
  let seed = 7, out = "";
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let x = Math.ceil((w * from) / 11) * 11; x < w - 10; x += 11) {
    const show = Math.min(1, (x / w - from) / (1 - from) / 0.6);
    const shape = 0.3 + 0.7 * Math.abs(Math.sin((x / w) * 11 + 0.6) * Math.cos((x / w) * 4));
    const reach = Math.round((tall * shape * (0.45 + 0.55 * next())) / 11);
    for (let j = -reach; j <= reach; j++) {
      const y = mid + j * 11, green = next() < 0.06;
      if (y < 8 || y > h - 14 || behindText(x, y)) continue;
      out += `<rect x="${x}" y="${y}" width="7.5" height="7.5" rx="1.5" fill="${green ? "#3f9c68" : "#7fa3da"}" opacity="${(show * (0.62 - (0.42 * Math.abs(j)) / (reach + 1))).toFixed(2)}"/>`;
    }
  }
  return out;
};

function header(c, small) {
  const w = small ? 480 : 1000, pad = small ? 28 : 40, size = small ? 22 : 21;
  const role = wrap(me.role, size, w - pad * 2);
  const nameEnd = pad + wide(me.name, small ? 50 : 60) - 8;
  const nowX = small ? pad : nameEnd + 32, nowY = small ? 98 + role.length * 31 + 34 : 58;
  // NOW: a gap walks around four squares, and the line changes every four seconds.
  const each = 100 / me.now.length;
  const css = `.n{opacity:0;animation:n ${me.now.length * 4}s infinite}@keyframes n{0%{opacity:0}2%,${each - 2}%{opacity:1}${each}%,100%{opacity:0}}.d{animation:d 2s steps(1) infinite}@keyframes d{0%{opacity:.2}25%,100%{opacity:1}}@media(prefers-reduced-motion:reduce){.n,.d{animation:none}.n:first-of-type,.first{opacity:1}}`;
  const dots = [[0, 0, 0], [7, 0, 0.5], [7, 7, 1], [0, 7, 1.5]].map(([x, y, t]) => `<rect class="d" style="animation-delay:${t}s" x="${nowX + x}" y="${nowY - 11 + y}" width="5" height="5" rx="1" fill="${c.green}"/>`).join("");
  const nowSize = small ? 21 : 18;
  const now = `${small ? "" : `<path d="M${nameEnd + 10} 44v50" stroke="${c.rule}"/>`}${dots}${text(nowX + 20, nowY, small ? 16 : 14, c.soft, "NOW", `${strong} letter-spacing="1.7"`)}${me.now.map((l, i) => `<g class="n${i ? "" : " first"}" style="animation-delay:${i * 4 - 0.4}s">${text(nowX, nowY + (small ? 28 : 27), nowSize, c.ink, l, strong)}</g>`).join("")}`;
  const top = small ? nowY + 62 : 178;
  const cols = small ? 2 : 4, cw = (w - 1) / cols, fs = small ? 19 : 16.5;
  const cells = me.facts.map(([n, t]) => [n, even(t, fs, cw - (small ? 44 : 50))]);
  const deep = Math.max(...cells.map((f) => f[1].length)), ch = (small ? 66 : 62) + deep * (small ? 25 : 22) + (small ? 12 : 16);
  const facts = cells.map(([n, t], i) => {
    const col = i % cols, x = 0.5 + col * cw, y = top + Math.floor(i / cols) * ch, left = col ? x + 24 : pad;
    return `<path d="M${x} ${y}h${cw}${col ? `M${x} ${y}v${ch}` : ""}" stroke="${c.rule}" fill="none"/>${text(left, y + (small ? 46 : 46), small ? 36 : 32, c.ink, n, `${strong} letter-spacing="-.9"`)}${block(left, y + (small ? 76 : 74), fs, small ? 25 : 22, c.soft, t)}`;
  }).join("");
  const h = top + ch * (4 / cols);
  return page(w, h, `${sheet(w, h, c)}${small ? wave(w, top, nowY + 8, 62, 0.45, (x, y) => y < nowY - 26) : wave(w, top, 86, 92, 0.5, (x, y) => x < pad + wide(me.role, size) + 14 && y > 104)}${text(pad, small ? 78 : 88, small ? 50 : 60, c.ink, me.name, `${strong} letter-spacing="-1.8"`)}${now}${block(pad, small ? 116 : 134, size, 31, c.soft, role)}${facts}`, css);
}

// Headings sit on their own strip, so they read as part of the same set.
const heading = (s) => (c, small) => {
  const w = small ? 480 : 1000, pad = small ? 24 : 28;
  const title = text(pad, small ? 46 : 41, small ? 32 : 27, c.ink, s.title, `${strong} letter-spacing="-.5"`);
  if (!small) return page(w, 64, `${sheet(w, 64, c)}${title}${text(w - pad, 39, 17, c.soft, s.sub, 'text-anchor="end"')}`);
  const sub = even(s.sub, 21, w - pad * 2);
  return page(w, 70 + sub.length * 28, `${sheet(w, 70 + sub.length * 28, c)}${title}${block(pad, 78, 21, 28, c.soft, sub)}`);
};

const row = (r) => (c, small) => {
  const w = small ? 480 : 1000, pad = small ? 24 : 28, tile = small ? 58 : 54, x = pad + tile + 18;
  const size = small ? 21 : 18, gap = small ? 30 : 27;
  let out = `${image(`logo-${r.id}`, pad, 26, tile, tile, 12)}<rect x="${pad}" y="26" width="${tile}" height="${tile}" rx="12" fill="none" stroke="${c.rule}"/>`;
  out += text(x, small ? 48 : 48, small ? 25 : 22, c.ink, r.name, strong) + lineIcon("out", w - pad - 20, 32, 20, c.soft);
  const line = even(r.line, size, w - x - pad - (small ? 10 : 0));
  if (r.when && !small) out += text(w - pad - 32, 48, 17, c.soft, r.when, 'text-anchor="end"');
  out += block(x, small ? 78 : 75, size, gap, c.soft, line);
  let y = (small ? 78 : 75) + (line.length - 1) * gap;
  if (r.when && small) out += text(x, (y += gap), size, c.soft, r.when);
  const left = small ? pad : x;
  y += small ? 46 : 40;
  r.points.forEach((point, i) => {
    const body = wrap(point, size, w - left - pad - 18);
    if (i) y += gap + (small ? 8 : 4);
    out += `<circle cx="${left + 3}" cy="${y - size * 0.33}" r="2.5" fill="${c.soft}"/>${block(left + 18, y, size, gap, c.ink, body)}`;
    y += (body.length - 1) * gap;
  });
  if (r.tech) {
    const cs = small ? 18 : 15.5, ch = small ? 36 : 32;
    let cx = left;
    y += small ? 22 : 20;
    for (const t of r.tech) {
      const cw = wide(t, cs) + (small ? 48 : 42);
      if (cx + cw > w - pad) { cx = left; y += ch + 9; }
      out += `<rect x="${cx + 0.5}" y="${y + 0.5}" width="${cw}" height="${ch}" rx="7" fill="${c.fill}" stroke="${c.rule}"/>`;
      const is = small ? 19 : 17, iy = y + (ch - is) / 2;
      out += pictures[t] ? `<g>${image(`${pictures[t]}-${c.name}`, cx + 9, iy, is, is, 3)}</g>` : symbol(icons[t], cx + 9, iy, is, c);
      out += text(cx + is + 16, y + ch / 2 + cs * 0.36, cs, c.ink, t, strong);
      cx += cw + 9;
    }
    y += ch;
  }
  const h = Math.round(y + (r.tech ? 28 : 32));
  return page(w, h, sheet(w, h, c) + out);
};

// Picture cards sit two or three to a line, on phones too, so phones get the picture and a large name only.
// Each picture includes its share of the gap, so the outer edges line up with everything else.
const card = (p, i, all) => (c, small) => {
  const n = all.length, full = small ? (n === 2 ? 740 : 920) : 1000, space = small ? 16 : 14;
  const slot = full / n, w = (full - space * (n - 1)) / n, x = i * (w + space - slot);
  const iw = w - 12, ih = Math.round(iw / (p.play ? 1.78 : 2)), size = 17;
  const name = small ? (n === 2 ? 27 : 36) : 20, gap = small ? 32 : 26, left = small ? 22 : 24;
  const names = all.map((q) => wrap(q.name, name, w - left - 14)), texts = small ? [] : all.map((q) => wrap(q.text, size, w - 46));
  const y = 6 + ih + (small ? 44 : 38);
  const last = y + (Math.max(...names.map((l) => l.length)) - 1) * gap;
  const h = small ? last + 30 : last + 30 + (Math.max(...texts.map((l) => l.length)) - 1) * 25 + 32;
  const badge = !p.play ? "" : small
    ? `<rect x="18" y="${ih - 48}" width="60" height="42" rx="21" fill="#22211c"/>${symbol("i-youtube", 35, ih - 40, 26, c)}`
    : `<rect x="18" y="${ih - 40}" width="84" height="34" rx="17" fill="#22211c"/>${symbol("i-youtube", 30, ih - 33, 20, c)}${text(57, ih - 17, 15.5, "#fff", "Play", strong)}`;
  return page(Math.round(slot * 100) / 100, h, `<g transform="translate(${x})">${sheet(w, h, c)}${image(p.id, 6.5, 6.5, iw - 1, ih, 10.5)}<path d="M6 ${6 + ih}h${iw}" stroke="${c.rule}"/><rect x="6" y="6" width="${iw}" height="${h - 12}" rx="11" fill="none" stroke="${c.rule}"/>${badge}${block(left, y, name, gap, c.ink, names[i]).replace(/<text/g, `<text ${strong}`)}${small ? "" : block(left, last + 30, size, 25, c.soft, texts[i])}</g>`);
};

const button = ([label, icon], main) => (c) => {
  const dark = main, w = Math.round(wide(label, 16) + (icon ? 56 : 36));
  const colour = dark ? c.onInk : c.ink;
  const art = !icon ? "" : ["file", "mail", "out"].includes(icon) ? lineIcon(icon, 15, 13, 18, colour) : `<g fill="${colour}">${symbol(icon, 16, 14, 16, c)}</g>`;
  return page(w, 44, `<rect x=".5" y=".5" width="${w - 1}" height="43" rx="10" fill="${dark ? c.ink : "none"}" stroke="${c.rule}"/>${art}${text(icon ? 41 : 18, 27.5, 16, colour, label, strong)}`);
};

// ---------------------------------------------------------------- README

rmSync(new URL("images", here), { recursive: true, force: true });
mkdirSync(new URL("images", here), { recursive: true });

/** Draws a picture for light, dark and phone, and returns the tag that picks the right one. */
function picture(id, draw, alt, size, phone = true) {
  const src = (look, small) => {
    const file = `${id}-${look}${small ? "-small" : ""}.svg`;
    writeFileSync(new URL(`images/${file}`, here), draw(looks[look], small));
    return `./profile/images/${file}`;
  };
  const small = phone ? `<source media="(max-width: 767px) and (prefers-color-scheme: dark)" srcset="${src("dark", true)}"><source media="(max-width: 767px)" srcset="${src("light", true)}">` : "";
  return `<picture>${small}<source media="(prefers-color-scheme: dark)" srcset="${src("dark", false)}"><img src="${src("light", false)}" ${size} alt="${safe(alt)}"></picture>`;
}
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const link = (url, inside) => `<a href="${safe(url)}">${inside}</a>`;

const parts = ["<!-- Built by profile/build.mjs. Edit the content there and run it, not this file. -->"];
parts.push(link(site, picture("header", header, `${me.name}. ${me.role} ${me.facts.map((f) => f.join(" ")).join(". ")}.`, 'width="100%"')));
for (const s of sections) {
  parts.push(`<h3>${picture(slug(s.title), heading(s), `${s.title}. ${s.sub}`, 'width="100%"')}</h3>`);
  for (const r of s.rows ?? []) {
    const alt = `${r.name}, ${r.when ?? "Televet"}. ${r.line}. ${r.points.join(" ")}${r.tech ? ` Built with ${r.tech.join(", ")}.` : ""}`;
    parts.push(link(r.url, picture(r.id, row(r), alt, 'width="100%"')));
    if (r.links) parts.push(`<p>${r.links.map(([t, u]) => link(u, picture(`link-${slug(t)}`, button([t, "out"]), t, 'height="38"', false))).join(" ")}</p>`);
  }
  if (s.cards) {
    // Four cards make two lines of two.
    const n = s.cards.length === 4 ? 2 : s.cards.length;
    for (let k = 0; k < s.cards.length; k += n) parts.push(`<p>${s.cards.slice(k, k + n).map((p, i, line) => link(p.url, picture(p.id, card(p, i, line), `${p.name}. ${p.text}`, `width="${n === 2 ? 50 : 33.33}%"`))).join("")}</p>`);
  }
  if (s.more) parts.push(`<p>${link(s.more[1], picture(`link-${slug(s.more[0])}`, button([s.more[0], "out"]), s.more[0], 'height="38"', false))}</p>`);
}
const mine = `${chirpling}/?me=${mascot.seed}#avatars`;
const face = `<img src="${safe(`${chirpling}/api/svg?seed=${mascot.seed}&mood=wave&size=120`)}" width="120" alt="A Chirpling mascot, drawn from the name ${mascot.seed}">`;
parts.push(`<p align="center"><br>${link(mine, face)}<br>${link(mine, picture(`link-${slug(mascot.label)}`, button([mascot.label, "out"]), mascot.label, 'height="38"', false))}</p>`);
parts.push(`<p align="center"><br>${connect.map((b) => link(b[2], picture(`button-${slug(b[0])}`, button(b, !b[1]), b[0], 'height="40"', false))).join(" ")}</p>`);
writeFileSync(new URL("../README.md", here), parts.join("\n\n") + "\n");
