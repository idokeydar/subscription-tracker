const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const perMonth = { weekly: 52 / 12, monthly: 1, quarterly: 1 / 3, yearly: 1 / 12 };
const cycles = { weekly: "Weekly", monthly: "Monthly", quarterly: "Every 3 months", yearly: "Yearly" };
const form = $("edit");
let user;
let subscriptions = [];
let editing = null;

function money(amount, currency) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}
const monthly = (sub) => sub.price * perMonth[sub.billing_cycle];

function costLevel(cost) {
  if (cost > 50) return "high";
  return cost >= 20 ? "mid" : "low";
}

function button(label, sub, onClick, className = "link") {
  const node = element("button", label, className);
  node.type = "button";
  node.setAttribute("aria-label", `${label} ${sub.name}`);
  node.addEventListener("click", () => onClick(node));
  return node;
}

function buildRow(sub) {
  const row = document.createElement("tr");
  const service = document.createElement("td");
  const name = element(sub.url ? "a" : "span", sub.name, "name");
  if (sub.url && /^https?:\/\//i.test(sub.url)) {
    name.href = sub.url;
    name.rel = "noopener noreferrer";
  }
  service.append(name);
  for (const text of [sub.category, sub.notes]) if (text) service.append(element("span", text, "note"));

  const actions = document.createElement("td");
  const group = element("div", "", "actions");
  group.append(button("Edit", sub, () => startEdit(sub)), button("Remove", sub, (node) => remove(sub, node)));
  actions.append(group);

  const cost = monthly(sub);
  row.append(
    service,
    element("td", money(cost, sub.currency), `num cost ${costLevel(cost)}`),
    element("td", money(cost * 12, sub.currency), "num"),
    element("td", cycles[sub.billing_cycle]),
    element("td", sub.next_renewal ? day.format(new Date(sub.next_renewal)) : "—"),
    actions,
  );
  ["", "", "Annual", "Billed", "Next renewal"].forEach((label, i) => {
    if (label) row.children[i].dataset.label = label;
  });
  return row;
}

function render() {
  subscriptions.sort((a, b) => monthly(b) - monthly(a) || a.name.localeCompare(b.name));
  $("rows").replaceChildren(...subscriptions.map(buildRow));
  $("table-wrap").hidden = !subscriptions.length;
  $("empty").hidden = subscriptions.length > 0;

  // Different currencies can't be added together, so each gets its own total.
  const totals = {};
  for (const sub of subscriptions) totals[sub.currency] = (totals[sub.currency] || 0) + monthly(sub);
  $("totals").replaceChildren(...Object.entries(totals).flatMap(([currency, total]) =>
    [["Per month", total, "key"], ["Per year", total * 12, ""]].map(([label, amount, className]) => {
      const box = document.createElement("div");
      box.append(element("dt", label), element("dd", money(amount, currency), className));
      return box;
    })));
}

async function load() {
  subscriptions = await ask(db.from("subscriptions").select("*"));
  render();
}

function startEdit(sub) {
  editing = sub;
  form.reset();
  if (sub) for (const field of form.elements) if (field.name) field.value = sub[field.name] ?? "";
  $("form-title").textContent = sub ? `Edit ${sub.name}` : "Add a subscription";
  $("cancel").hidden = !sub;
  if (sub) {
    $("form-title").scrollIntoView();
    form.elements.name.focus({ preventScroll: true });
  }
}

function remove(sub, node) {
  if (!confirm(`Remove ${sub.name} from your list?`)) return;
  run(node, async () => {
    await ask(db.from("subscriptions").delete().eq("id", sub.id));
    if (editing?.id === sub.id) startEdit(null);
    await load();
    show(`Removed ${sub.name}.`);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim() || null]));
  values.price = Number(values.price);
  values.currency = values.currency.toUpperCase();
  run(form.querySelector(".drop"), async () => {
    if (!values.name) throw new Error("Give the subscription a name.");
    if (values.url && !/^https?:\/\//i.test(values.url)) throw new Error("The website has to start with https://");
    const table = db.from("subscriptions");
    await ask(editing ? table.update(values).eq("id", editing.id) : table.insert(values));
    startEdit(null);
    await load();
    show(`Saved ${values.name}.`);
  }).then(() => $("message").scrollIntoView({ block: "center" }));
});
$("cancel").addEventListener("click", () => startEdit(null));

$("feedback").addEventListener("submit", (event) => {
  event.preventDefault();
  const feedback = event.target;
  run(feedback.querySelector("button"), async () => {
    const message = new FormData(feedback).get("message").trim();
    if (!message) throw new Error("Write something first.");
    await ask(db.from("events").insert({ type: "feedback", metadata: { message } }));
    feedback.reset();
    show("Sent. Thank you.", false, "feedback-message");
  }, "feedback-message");
});

$("delete-account").addEventListener("click", (event) => {
  if (!confirm("Delete your account and everything saved in it? This can't be undone.")) return;
  run(event.target, async () => {
    await ask(db.rpc("delete_my_account"));
    await leave();
  });
});

// Moves the list saved by the tracker page into the account. localStorage is cleared only
// after the database has the rows, so a failed import can be tried again.
async function importPending() {
  const stored = localStorage.getItem(PENDING);
  if (!stored) return "";
  let list;
  try {
    list = JSON.parse(stored);
    if (!Array.isArray(list)) throw new Error();
  } catch {
    localStorage.removeItem(PENDING);
    return "The list saved in this browser was damaged. Open your statement again to save it.";
  }
  const have = new Set(subscriptions.map((sub) => sub.name.trim().toLowerCase()));
  const fresh = list.filter((sub) => !have.has(sub.name.trim().toLowerCase()))
    .map(({ id, name, price, currency, billing_cycle, next_renewal }) =>
      ({ id, name, price, currency, billing_cycle, next_renewal }));
  if (fresh.length) {
    await ask(db.from("subscriptions").upsert(fresh, { onConflict: "id", ignoreDuplicates: true }));
    await db.from("events").insert({ type: "import", metadata: { count: fresh.length } }); // analytics only
  }
  localStorage.removeItem(PENDING);
  await load();
  const skipped = list.length - fresh.length;
  return `Added ${fresh.length} from your statement.${skipped ? ` ${skipped} already on your list.` : ""}`;
}

(async () => {
  user = await requireUser();
  if (!user) return;
  $("content").hidden = false;
  run($("sign-out"), async () => {
    const profile = await ask(db.from("profiles").select("is_admin").eq("id", user.id).maybeSingle());
    if (!profile) return leave(); // the account was deleted
    $("admin-link").hidden = !profile.is_admin;
    await load();
    show(await importPending());
  });
})();
