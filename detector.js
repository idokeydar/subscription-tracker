const SERVICES = [{"name": "Netflix", "aliases": ["NETFLIX"], "frequency": "monthly"}, {"name": "Spotify", "aliases": ["SPOTIFY"], "frequency": "monthly", "annual_min": 60}, {"name": "Apple Music", "aliases": ["APPLE MUSIC"], "frequency": "monthly", "annual_min": 60}, {"name": "Apple TV+", "aliases": ["APPLE TV", "APPLE TV+"], "frequency": "monthly", "annual_min": 60}, {"name": "Apple One", "aliases": ["APPLE ONE"], "frequency": "monthly"}, {"name": "iCloud+", "aliases": ["ICLOUD", "ICLOUD+"], "frequency": "monthly"}, {"name": "Google One", "aliases": ["GOOGLE ONE", "GOOGLE STORAGE"], "frequency": "monthly", "annual_min": 29}, {"name": "Google Workspace", "aliases": ["GOOGLE WORKSPACE", "GSUITE", "GOOGLE GSUITE"], "frequency": "monthly"}, {"name": "YouTube Premium", "aliases": ["YOUTUBE PREMIUM", "YOUTUBEPREMIUM", "YOUTUBE"], "frequency": "monthly", "annual_min": 75}, {"name": "YouTube TV", "aliases": ["YOUTUBE TV", "YOUTUBETV"], "frequency": "monthly"}, {"name": "Disney+", "aliases": ["DISNEY PLUS", "DISNEYPLUS", "DISNEY+"], "frequency": "monthly", "annual_min": 70}, {"name": "Hulu", "aliases": ["HULU"], "frequency": "monthly", "annual_min": 100}, {"name": "Max (HBO)", "aliases": ["HBO MAX", "HBOMAX", "HBO", "MAX.COM"], "frequency": "monthly", "annual_min": 90}, {"name": "Paramount+", "aliases": ["PARAMOUNT PLUS", "PARAMOUNT+", "PARAMOUNTPLUS"], "frequency": "monthly", "annual_min": 50}, {"name": "Peacock", "aliases": ["PEACOCK", "PEACOCK TV", "PEACOCKTV"], "frequency": "monthly", "annual_min": 50}, {"name": "Crunchyroll", "aliases": ["CRUNCHYROLL"], "frequency": "monthly", "annual_min": 60}, {"name": "Amazon Prime", "aliases": ["AMAZON PRIME", "AMZN PRIME", "PRIME MEMBERSHIP"], "frequency": "annual", "annual_min": 60}, {"name": "Prime Video", "aliases": ["PRIME VIDEO", "AMAZON PRIME VIDEO"], "frequency": "monthly"}, {"name": "Kindle Unlimited", "aliases": ["KINDLE UNLTD", "KINDLE UNLIMITED"], "frequency": "monthly", "annual_min": 100}, {"name": "Audible", "aliases": ["AUDIBLE"], "frequency": "monthly", "annual_min": 100}, {"name": "SiriusXM", "aliases": ["SIRIUSXM", "SIRIUS XM", "SXM"], "frequency": "monthly", "annual_min": 80}, {"name": "Pandora", "aliases": ["PANDORA MUSIC", "PANDORA PREMIUM", "PANDORA PLUS"], "frequency": "monthly", "annual_min": 45}, {"name": "Tidal", "aliases": ["TIDAL MUSIC", "TIDAL"], "frequency": "monthly"}, {"name": "Xbox Game Pass", "aliases": ["XBOX", "GAME PASS"], "frequency": "monthly"}, {"name": "PlayStation Plus", "aliases": ["PLAYSTATION PLUS", "PLAYSTATION NETWORK", "PLAYSTATIONNETWORK"], "frequency": "monthly"}, {"name": "Nintendo Switch Online", "aliases": ["NINTENDO SWITCH ONLINE"], "frequency": "annual", "annual_min": 19}, {"name": "Discord Nitro", "aliases": ["DISCORD", "DISCORD NITRO"], "frequency": "monthly", "annual_min": 29}, {"name": "Twitch", "aliases": ["TWITCH", "TWITCHINTERACTIVE"], "frequency": "monthly"}, {"name": "Adobe", "aliases": ["ADOBE"], "frequency": "monthly", "annual_min": 100}, {"name": "Microsoft 365", "aliases": ["MICROSOFT 365", "OFFICE 365", "MICROSOFT OFFICE"], "frequency": "annual", "annual_min": 60}, {"name": "Dropbox", "aliases": ["DROPBOX"], "frequency": "monthly", "annual_min": 100}, {"name": "Canva", "aliases": ["CANVA"], "frequency": "monthly", "annual_min": 100}, {"name": "Figma", "aliases": ["FIGMA"], "frequency": "monthly", "annual_min": 140}, {"name": "Notion", "aliases": ["NOTION", "NOTION LABS"], "frequency": "monthly", "annual_min": 90}, {"name": "Slack", "aliases": ["SLACK"], "frequency": "monthly", "annual_min": 80}, {"name": "Zoom", "aliases": ["ZOOM.US", "ZOOM.COM", "ZOOM VIDEO"], "frequency": "monthly", "annual_min": 100}, {"name": "GitHub", "aliases": ["GITHUB"], "frequency": "monthly", "annual_min": 40}, {"name": "ChatGPT (OpenAI)", "aliases": ["CHATGPT", "OPENAI"], "frequency": "monthly"}, {"name": "Claude (Anthropic)", "aliases": ["CLAUDE.AI", "ANTHROPIC"], "frequency": "monthly"}, {"name": "Grammarly", "aliases": ["GRAMMARLY"], "frequency": "annual", "annual_min": 100}, {"name": "Evernote", "aliases": ["EVERNOTE"], "frequency": "monthly", "annual_min": 70}, {"name": "1Password", "aliases": ["1PASSWORD"], "frequency": "annual", "annual_min": 30}, {"name": "LastPass", "aliases": ["LASTPASS"], "frequency": "annual", "annual_min": 30}, {"name": "NordVPN", "aliases": ["NORDVPN", "NORD VPN"], "frequency": "annual", "annual_min": 40}, {"name": "ExpressVPN", "aliases": ["EXPRESSVPN", "EXPRESS VPN"], "frequency": "annual", "annual_min": 60}, {"name": "Norton", "aliases": ["NORTON", "NORTONLIFELOCK"], "frequency": "annual", "annual_min": 30}, {"name": "Squarespace", "aliases": ["SQUARESPACE", "SQSP"], "frequency": "monthly", "annual_min": 100}, {"name": "Wix", "aliases": ["WIX", "WIX.COM"], "frequency": "monthly", "annual_min": 100}, {"name": "LinkedIn Premium", "aliases": ["LINKEDIN"], "frequency": "monthly", "annual_min": 200}, {"name": "New York Times", "aliases": ["NYTIMES", "NEW YORK TIMES", "NYT"], "frequency": "monthly", "annual_min": 60}, {"name": "Wall Street Journal", "aliases": ["WSJ", "WALL STREET JOURNAL", "DJ WSJ"], "frequency": "monthly", "annual_min": 90}, {"name": "Washington Post", "aliases": ["WASHINGTON POST", "WASHPOST"], "frequency": "monthly", "annual_min": 35}, {"name": "The Economist", "aliases": ["ECONOMIST", "THE ECONOMIST"], "frequency": "monthly", "annual_min": 90}, {"name": "Medium", "aliases": ["MEDIUM.COM", "MEDIUM CORPORATION", "MEDIUM MONTHLY", "MEDIUM ANNUAL"], "frequency": "monthly", "annual_min": 45}, {"name": "Patreon", "aliases": ["PATREON"], "frequency": "monthly"}, {"name": "Duolingo", "aliases": ["DUOLINGO"], "frequency": "annual", "annual_min": 45}, {"name": "Headspace", "aliases": ["HEADSPACE"], "frequency": "annual", "annual_min": 50}, {"name": "Calm", "aliases": ["CALM.COM", "CALM APP"], "frequency": "annual", "annual_min": 40}, {"name": "Strava", "aliases": ["STRAVA"], "frequency": "annual", "annual_min": 50}, {"name": "Peloton", "aliases": ["PELOTON", "ONEPELOTON"], "frequency": "monthly"}, {"name": "Planet Fitness", "aliases": ["PLANET FITNESS", "PLANET FIT", "PLANETFITNESS"], "frequency": "monthly"}, {"name": "Instacart+", "aliases": ["INSTACART MEMBERSHIP", "INSTACART+", "INSTACART SUBSCRIPTION"], "frequency": "annual", "annual_min": 79}, {"name": "DoorDash DashPass", "aliases": ["DASHPASS", "DOORDASH DASHPASS"], "frequency": "monthly", "annual_min": 90}, {"name": "Uber One", "aliases": ["UBER ONE"], "frequency": "monthly", "annual_min": 90}, {"name": "Walmart+", "aliases": ["WALMART+", "WALMART PLUS", "WMT PLUS"], "frequency": "monthly", "annual_min": 90}, {"name": "Costco Membership", "aliases": ["COSTCO MEMBERSHIP", "COSTCO ANNUAL RENEWAL"], "frequency": "annual", "annual_min": 60}, {"name": "HelloFresh", "aliases": ["HELLOFRESH", "HELLO FRESH"], "frequency": "monthly"}];
// The detection rules of detector.py, for the published site. Change both files together.
// build_site.py puts the service catalog above this code as SERVICES.
(() => {
const MAX_ROWS = 25000, MAX_COLUMNS = 100, MAX_TEXT = 200, MAX_AMOUNT = 1e7, MAX_FIELD = 131072;
const TOLERANCE = 0.15, MIN_CHARGES = 3, DAY = 86400000;
const WINDOWS = { monthly: [25, 35], annual: [350, 380] };
const BUNDLE_NAME = "Apple / Google (multiple subscriptions)";

// ---------------------------------------------------------------- CSV parsing

const COLUMNS = {
  date: ["transaction date", "trans date", "date", "purchase date", "post date", "posted date", "posting date"],
  description: ["description", "merchant", "merchant name", "payee", "name", "transaction description",
    "original description", "appears on your statement as", "details"],
  amount: ["amount", "transaction amount", "amount usd", "charge amount"],
  debit: ["debit", "debit amount", "charges", "withdrawals"],
  credit: ["credit", "credit amount", "credits", "deposits"],
  category: ["category", "merchant category"],
  type: ["type", "transaction type"],
};
const PURCHASE_TYPE = /\b(?:sale|purchase|debit)\b/i;
const CREDIT_TYPE = /\b(?:payment|credit|refund|return|reversal)\b/i;
const NOT_A_PURCHASE = new RegExp(
  "\\bpayment\\b.*\\bthank you\\b|\\bthank you\\b.*\\bpayment\\b|\\bauto-?pmt\\b" +
  "|^\\s*(?:autopay|online|mobile|automatic) payment\\b|\\binterest charged?\\b|\\blate fee\\b", "i");

function mapColumns(row) {
  const names = row.map((cell) => cell.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  const found = {};
  for (const [field, options] of Object.entries(COLUMNS)) {
    const option = options.find((name) => names.includes(name));
    if (option) found[field] = names.indexOf(option);
  }
  return found;
}

// Returns rows of cells, or null if a cell is too long to be real.
function parseRows(text, delimiter) {
  const rows = [];
  const end = text.length;
  let row = [], at = 0;
  while (at < end) {
    let cell = "";
    if (text[at] === '"') {
      at++;
      for (;;) {
        const quote = text.indexOf('"', at);
        const stop = quote < 0 ? end : quote;
        cell += text.slice(at, stop);
        at = stop + 1;
        if (cell.length > MAX_FIELD) return null;
        if (quote < 0 || text[at] !== '"') break;
        cell += '"';
        at++;
      }
    }
    const start = at;
    while (at < end && text[at] !== delimiter && text[at] !== "\n" && text[at] !== "\r") at++;
    cell += text.slice(start, at);
    if (cell.length > MAX_FIELD) return null;
    row.push(cell);
    if (text[at] === delimiter) {
      at++;
      if (at < end) continue;
      row.push("");
    } else if (text[at] === "\r" && text[at + 1] === "\n") at += 2;
    else at++;
    rows.push(row);
    row = [];
  }
  return rows;
}

function count(text, character) {
  let total = 0;
  for (let at = text.indexOf(character); at >= 0; at = text.indexOf(character, at + 1)) total++;
  return total;
}

function readTable(buffer) {
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
  } catch {
    text = new TextDecoder("windows-1252").decode(buffer);
  }
  if (!text.trim()) throw new Error("The file is empty.");
  if (text.includes("\0")) {
    throw new Error("This doesn't look like a CSV file. Export your transactions as CSV and try again.");
  }
  if (Math.max(count(text, "\n"), count(text, "\r")) > MAX_ROWS) {
    throw new Error("This file has more than 25,000 lines. Export a shorter date range.");
  }
  for (const delimiter of ",;\t") {
    const rows = parseRows(text, delimiter);
    if (!rows) continue;
    for (let i = 0; i < Math.min(25, rows.length); i++) {
      if (rows[i].length > MAX_COLUMNS) continue;
      const cols = mapColumns(rows[i]);
      if ("date" in cols && "description" in cols && ("amount" in cols || "debit" in cols)) {
        return [cols, rows.slice(i + 1).filter((row) => row.some((cell) => cell.trim()))];
      }
    }
  }
  throw new Error("Couldn't find date, description and amount columns in this file.");
}

function toNumber(text) {
  const negative = text.startsWith("(") || text.includes("-") || text.includes("\u2212");
  const digits = text.replace(/[^\d.]/g, "");
  if (!/^(\d+\.?\d*|\.\d+)$/.test(digits)) return null;
  const value = Number(digits);
  if (value > MAX_AMOUNT) return null;
  return negative ? -value : value;
}

// Dates are day numbers since 1970, so gaps are plain subtraction.
function dayNumber(year, month, day) {
  if (year < 100) year += year < 70 ? 2000 : 1900;
  const date = new Date(Date.UTC(year, month - 1, day));
  const real = date.getUTCMonth() === month - 1 && date.getUTCDate() === day && year > 1677 && year < 2262;
  return real ? date.getTime() / DAY : null;
}
const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
const TIME = "(?:[T\\s,]+\\d{1,2}:\\d{2}.*)?$";
const ISO = new RegExp("^(\\d{4})[-/.](\\d{1,2})[-/.](\\d{1,2})" + TIME);
const COMPACT = /^(\d{4})(\d{2})(\d{2})$/;
const NUMERIC = new RegExp("^(\\d{1,2})[-/.](\\d{1,2})[-/.](\\d{4}|\\d{2})" + TIME);
const DAY_NAME = "^(?:[a-z]{3,9},?\\s+)??";
const MONTH_FIRST = new RegExp(DAY_NAME + "([a-z]{3,9})\\.?[-\\s]+(\\d{1,2})(?:st|nd|rd|th)?[-,\\s]+(\\d{4}|\\d{2})" + TIME, "i");
const DAY_FIRST = new RegExp(DAY_NAME + "(\\d{1,2})(?:st|nd|rd|th)?[-\\s]+([a-z]{3,9})\\.?[-,\\s]+(\\d{4}|\\d{2})" + TIME, "i");
const FULL_MONTHS = ("january february march april may june july august september october november december").split(" ");
const monthNumber = (name) => {
  const lower = name.toLowerCase();
  if (lower === "sept") return 9;
  return (MONTHS.indexOf(lower) + 1) || (FULL_MONTHS.indexOf(lower) + 1);
};

function parseDate(text, dayFirst) {
  let m = ISO.exec(text) || COMPACT.exec(text);
  if (m) return dayNumber(+m[1], +m[2], +m[3]);
  if ((m = NUMERIC.exec(text))) {
    const [a, b, year] = [+m[1], +m[2], +m[3]];
    const [month, day] = dayFirst ? [b, a] : [a, b];
    return month > 12 ? dayNumber(year, day, month) : dayNumber(year, month, day);
  }
  if ((m = MONTH_FIRST.exec(text)) && monthNumber(m[1])) return dayNumber(+m[3], monthNumber(m[1]), +m[2]);
  if ((m = DAY_FIRST.exec(text)) && monthNumber(m[2])) return dayNumber(+m[3], monthNumber(m[2]), +m[1]);
  return null;
}

const iso = (day) => new Date(day * DAY).toISOString().slice(0, 10);

function addMonths(day, months) {
  const date = new Date(day * DAY);
  const [year, month] = [date.getUTCFullYear(), date.getUTCMonth() + months];
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return Date.UTC(year, month, Math.min(date.getUTCDate(), last)) / DAY;
}

function parseCsv(buffer) {
  const [cols, body] = readTable(buffer);
  const cell = (row, field) => (row[cols[field]] ?? "").trim().slice(0, MAX_TEXT);
  let rows = body.map((row) => ({
    dateText: cell(row, "date"), description: cell(row, "description"),
    category: cell(row, "category"), type: cell(row, "type"),
    amount: toNumber(cell(row, "amount")), debit: toNumber(cell(row, "debit")), credit: toNumber(cell(row, "credit")),
  }));
  if (!("amount" in cols)) {
    const flip = rows.filter((r) => r.debit < 0).length > rows.filter((r) => r.debit > 0).length;
    for (const r of rows) {
      const debit = flip && r.debit !== null ? -r.debit : r.debit;
      r.amount = debit || (r.credit === null ? null : -Math.abs(r.credit)); // 0.00 can fill the unused column
    }
  }
  // Read the whole file as day-first if any date can only be day-first.
  const dayFirst = rows.some((r) => {
    const m = /^(\d{1,2})[/.-]\d{1,2}[/.-]\d{2,4}/.exec(r.dateText);
    return m && +m[1] > 12;
  });
  for (const r of rows) r.date = parseDate(r.dateText, dayFirst);

  const stats = { rows: rows.length };
  rows = rows.filter((r) => r.date !== null && r.amount !== null && r.description);
  stats.skipped_rows = stats.rows - rows.length;
  if (!rows.length) throw new Error("The file has the right columns, but no readable transactions.");
  let [first, last] = [Infinity, -Infinity];
  for (const r of rows) [first, last] = [Math.min(first, r.date), Math.max(last, r.date)];
  stats.first_date = iso(first);
  stats.last_date = iso(last);

  if ("amount" in cols) {
    let purchases = rows.filter((r) => PURCHASE_TYPE.test(r.type));
    if (!purchases.length) purchases = rows.filter((r) => !NOT_A_PURCHASE.test(r.description));
    const negatives = purchases.filter((r) => r.amount < 0).length;
    if (negatives > purchases.filter((r) => r.amount > 0).length) for (const r of rows) r.amount = -r.amount;
  }
  const charges = rows.filter((r) => r.amount > 0 && !CREDIT_TYPE.test(r.type) && !NOT_A_PURCHASE.test(r.description));
  return [charges.sort((a, b) => a.date - b.date), stats, last];
}

// ---------------------------------------------------------- Merchant matching

const BUNDLE = /\b(?<apple>(APPLE|ITUNES)\s*\.?\s*COM\s*\/?\s*BILL)\b|\bGOOGLE\s*\*?\s*(GOOGLE\s*)?PLAY\b/;
const PROCESSOR = /^(PAYPAL|PP|SQ|SP|PY|FS|CKO|IN|PADDLE(\.NET)?|STRIPE)\s*\*\s*/;
const PHONE = /\+?\b(1[-. ])?\(?\d{3}\)?[-. ]\d{3}[-. ]?\d{4}\b|\b\d{3}-[A-Z]{7}\b/g;
const NOISE = new Set(("INC LLC LTD CORP COM NET WWW HTTP HTTPS ONLINE BILL BILLING " +
  "RECURRING AUTOPAY SUBSCRIPTION").split(" "));
const LOCATIONS = new Set(("US USA AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT " +
  "NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC").split(" "));
const EXCLUDED_CATEGORY = new RegExp("\\b(grocer(y|ies)|supermarkets?|gas(?!\\s*(&|and)\\s*electric)|gasoline|fuel" +
  "|restaurants?|dining|food|coffee)\\b", "i");
const EXCLUDED_MERCHANT = new RegExp(
  "^TST\\s*\\*|\\b(GROCERY|GROCERIES|GROCER|SUPERMARKET|FOODS|WHOLEFDS|TRADER JOE'?S?|SAFEWAY|KROGER" +
  "|ALDI|COSTCO|WAL-?MART|TARGET|PUBLIX|WEGMANS|ALBERTSONS|FOOD LION|H-E-B|SPROUTS" +
  "|SHELL|CHEVRON|EXXON(MOBIL)?|MOBIL|BP|ARCO|TEXACO|SUNOCO|SPEEDWAY|VALERO|CITGO|WAWA" +
  "|7-ELEVEN|GAS STATION|FUEL|RESTAURANT|CAFE|COFFEE|PIZZA|PIZZERIA|GRILL|DELI|BAKERY|DINER" +
  "|SUSHI|TAQUERIA|MCDONALD'?S?|STARBUCKS|CHIPOTLE|SUBWAY|DUNKIN|PANERA|CHICK-FIL-A|TACO BELL" +
  "|WENDY'?S|BURGER KING|DOORDASH|GRUBHUB|UBER\\s*\\*?\\s*EATS)\\b");

const words = (text) => text.split(/\s+/).filter(Boolean);
const tokens = (text) => words(text.toUpperCase().replace(/[^A-Z0-9+&']+/g, " "));

function normalizeMerchant(description) {
  let text = description.toUpperCase().trim().replace(PROCESSOR, "").replace(PHONE, " ");
  const star = text.indexOf("*");
  // The part after * is often a reference, such as *2K4LM81Q0.
  if (star >= 0 && text.slice(0, star).trim() && /\d/.test(text.slice(star + 1))) text = text.slice(0, star);
  const all = tokens(text);
  // Digits are store numbers and references, except in a leading word (24 HOUR FITNESS).
  const kept = all.filter((word, i) => !NOISE.has(word) && (i === 0 || !/\d/.test(word)));
  while (kept.length > 1 && LOCATIONS.has(kept.at(-1))) kept.pop();
  return kept.join(" ") || all.join(" ") || description.toUpperCase().trim();
}

// Longest first, so YOUTUBE TV wins over YOUTUBE.
const CATALOG = SERVICES.flatMap((service) => service.aliases.map((alias) => [` ${tokens(alias).join(" ")} `, service]))
  .sort((a, b) => b[0].length - a[0].length);

function matchService(description) {
  const text = ` ${tokens(description).join(" ")} `;
  return CATALOG.find(([alias]) => text.includes(alias))?.[1];
}

// ------------------------------------------------------------------ Detection

const ascending = (values) => [...values].sort((a, b) => a - b);
function median(values) {
  const sorted = ascending(values), half = sorted.length >> 1;
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}
const total = (values) => values.reduce((sum, value) => sum + value, 0);
const near = (amount, center) => Math.abs(amount - center) <= center * TOLERANCE + 1e-9;

// Two decimals. Exact halves go to the even digit, as Python does.
function round(value) {
  if (Number.isInteger(value * 8) && !Number.isInteger(value * 4)) {
    const low = Math.floor(value * 100);
    return (low % 2 ? low + 1 : low) / 100;
  }
  return Number(value.toFixed(2));
}

// Median amount, or null if too few charges sit close to it. After a price change the median
// can fall between the two prices, so the two middle charges are tried as well.
function typicalAmount(amounts) {
  const sorted = ascending(amounts), half = sorted.length >> 1;
  const low = sorted.length % 2 ? half : half - 1;
  for (const center of [median(amounts), sorted[half], sorted[low]]) {
    const close = amounts.filter((amount) => near(amount, center)).length;
    if (close >= MIN_CHARGES && close * 2 >= amounts.length) return center;
  }
  return null;
}

function cadence(group) {
  const days = ascending(new Set(group.map((charge) => charge.date)));
  const gaps = days.slice(1).map((day, i) => day - days[i]);
  if (gaps.length < MIN_CHARGES - 1) return null;
  const middle = median(gaps);
  for (const [frequency, [low, high]] of Object.entries(WINDOWS)) {
    // Allows an occasional skipped or late charge.
    const inWindow = gaps.filter((gap) => low <= gap && gap <= high).length;
    if (low <= middle && middle <= high && inWindow * 2 > gaps.length) return frequency;
  }
  return null;
}

// Drop one-off purchases: other prices that arrive too soon to be the next renewal.
function withoutExtras(group, amount) {
  let previous = null;
  return group.filter((charge) => {
    const keep = near(charge.amount, amount) || previous === null || charge.date - previous >= WINDOWS.monthly[0];
    if (keep) previous = charge.date;
    return keep;
  });
}

// Split a merchant billing several plans side by side. Price levels that follow one another
// are a price change, and stay together.
function splitPlans(group) {
  let remaining = group;
  const plans = [];
  while (remaining.length >= MIN_CHARGES) {
    const counts = new Map();
    for (const { amount } of remaining) counts.set(amount, (counts.get(amount) || 0) + 1);
    const seed = [...counts].reduce((a, b) => (b[1] > a[1] || (b[1] === a[1] && b[0] > a[0]) ? b : a))[0];
    const plan = remaining.filter((charge) => near(charge.amount, seed));
    remaining = remaining.filter((charge) => !near(charge.amount, seed));
    if (plan.length >= MIN_CHARGES && cadence(plan)) plans.push(plan);
  }
  plans.sort((a, b) => a[0].date - b[0].date);
  const overlapping = plans.slice(1).every((plan, i) => plan[0].date < plans[i].at(-1).date);
  return plans.length < 2 || !overlapping ? [group] : plans;
}

function makeRow(name, amount, frequency, last, charges, known, fileEnd, notes) {
  const annual = frequency === "annual";
  const next = addMonths(last, annual ? 12 : 1);
  const lapsed = next + 10 < fileEnd;
  if (lapsed) notes.push("No recent charge, so it may be cancelled. Not counted in the totals.");
  const monthly = annual ? amount / 12 : amount;
  return {
    name, monthly_cost: round(monthly), annual_cost: round(monthly * 12), frequency,
    last_charge: iso(last), next_charge: lapsed ? null : iso(next), charge_count: charges,
    known, active: !lapsed, note: notes.join(" ") || null,
  };
}

const dollars = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function detectGroup(group, service, fileEnd) {
  let latest = group.at(-1);
  const name = service ? service.name : words(latest.description).join(" ");
  let amount = typicalAmount(group.map((charge) => charge.amount));
  let frequency = null;
  // A game bought between two Xbox renewals must not hide the subscription.
  if (amount !== null) frequency = cadence(group) || cadence(group.filter((charge) => near(charge.amount, amount)));

  if (frequency === null) {
    // One yearly charge is enough for a known service; there may be a second a year apart.
    const aYearApart = group.length === 1 || (group.length === 2 && group[1].date - group[0].date >= 300);
    const yearly = service && ("annual_min" in service
      ? latest.amount >= service.annual_min : service.frequency === "annual");
    if (!aYearApart || !yearly) return null;
    amount = median(group.map((charge) => charge.amount));
    frequency = "annual";
  } else {
    group = withoutExtras(group, amount);
    latest = group.at(-1);
  }
  const notes = [];
  if (Math.abs(latest.amount - amount) > Math.max(0.02 * amount, 0.01)) {
    notes.push(`Latest charge was $${dollars.format(latest.amount)}. Costs use the median.`);
  }
  return makeRow(name, amount, frequency, latest.date, group.length, Boolean(service), fileEnd, notes);
}

// Apple and Google bill many products under one description, so report one combined row.
function detectBundle(group, fileEnd) {
  const month = (day) => { const d = new Date(day * DAY); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
  const last = group.at(-1).date;
  const totals = new Array(month(last) - month(group[0].date) + 1).fill(0);
  for (const charge of group) totals[month(charge.date) - month(group[0].date)] += charge.amount;
  const monthly = median(totals) || total(totals) / totals.length;
  const apple = group.map((charge) => BUNDLE.exec(charge.description.toUpperCase()).groups.apple !== undefined);
  const billers = [];
  if (apple.includes(true)) billers.push("Apple");
  if (apple.includes(false)) billers.push("Google");
  const row = makeRow(BUNDLE_NAME, monthly, "monthly", last, group.length, true, fileEnd, [
    `${billers.join(" and ")} combine${billers.length === 1 ? "s" : ""} apps, storage and media ` +
    "under one description. Cost is a typical month's total and may include one-time " +
    "purchases. Check your account for the individual subscriptions."]);
  row.frequency = "varies";
  if (row.active) {
    // Several billing days are mixed here: the next one is the earliest still to come.
    const byPrice = new Map();
    for (const { amount, date } of group) byPrice.set(amount, [...(byPrice.get(amount) || []), date]);
    const upcoming = [...byPrice.values()].filter((dates) => dates.length > 1)
      .map((dates) => addMonths(dates.at(-1), 1)).filter((day) => day > last);
    if (upcoming.length) row.next_charge = iso(Math.min(...upcoming));
  }
  return row;
}

function detectSubscriptions(charges, fileEnd) {
  const groups = new Map();
  for (const charge of charges) {
    let kind = "other", service, key;
    if (BUNDLE.test(charge.description.toUpperCase())) [kind, key] = ["bundle", ""];
    else if ((service = matchService(charge.description))) [kind, key] = ["known", service.name];
    else key = normalizeMerchant(charge.description);
    const id = `${kind}:${key}`;
    if (!groups.has(id)) groups.set(id, { kind, service, group: [] });
    groups.get(id).group.push(charge);
  }

  const results = [];
  for (const { kind, service, group } of groups.values()) {
    if (kind === "bundle") {
      results.push(detectBundle(group, fileEnd));
      continue;
    }
    if (kind === "other") {
      if (group.length < MIN_CHARGES) continue;
      const counts = new Map();
      for (const { category } of group) counts.set(category, (counts.get(category) || 0) + 1);
      const category = [...counts].reduce((a, b) => (b[1] > a[1] ? b : a))[0];
      if (EXCLUDED_CATEGORY.test(category)
          || group.some((charge) => EXCLUDED_MERCHANT.test(charge.description.toUpperCase()))) continue;
    }
    for (const plan of splitPlans(group)) {
      const row = detectGroup(plan, service, fileEnd);
      if (row) results.push(row);
    }
  }
  return results.sort((a, b) => b.monthly_cost - a.monthly_cost || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}

function analyzeBytes(buffer) {
  const [charges, stats, fileEnd] = parseCsv(buffer);
  const subscriptions = detectSubscriptions(charges, fileEnd);
  const active = subscriptions.filter((sub) => sub.active);
  return {
    subscriptions,
    total_monthly: round(total(active.map((sub) => sub.monthly_cost))),
    total_annual: round(total(active.map((sub) => sub.annual_cost))),
    ...stats,
  };
}

globalThis.analyzeBytes = analyzeBytes;
globalThis.analyzeFile = async (file) => analyzeBytes(await file.arrayBuffer());
})();
