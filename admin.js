function bars(id, items, empty) {
  const most = Math.max(1, ...items.map((item) => item.count));
  $(id).replaceChildren(...items.map(({ label, count }) => {
    const row = document.createElement("li");
    const meter = document.createElement("meter");
    meter.max = most;
    meter.value = count;
    meter.setAttribute("aria-hidden", "true"); // the number beside it says the same
    row.append(element("span", label), meter, element("span", count));
    return row;
  }));
  if (!items.length) $(id).append(element("li", empty));
}

(async () => {
  const user = await requireUser();
  if (!user) return;
  run($("sign-out"), async () => {
    const profile = await ask(db.from("profiles").select("is_admin").eq("id", user.id).maybeSingle());
    if (!profile?.is_admin) return location.replace("dashboard");
    $("content").hidden = false;
    const stats = await ask(db.rpc("admin_stats"));
    const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
    $("users").textContent = stats.users;
    $("subscriptions").textContent = stats.subscriptions;
    bars("services", stats.top_services.map(({ name, count }) => ({ label: name, count })), "Nothing saved yet.");
    bars("signups", stats.signups.map((item) => ({ label: day.format(new Date(item.day)), count: item.count })), "");
    $("feedback-list").replaceChildren(...stats.feedback.map((item) => {
      const row = element("li", item.message ?? "");
      row.append(element("span", `${item.email}, ${day.format(new Date(item.created_at))}`, "note"));
      return row;
    }));
    if (!stats.feedback.length) $("feedback-list").append(element("li", "No feedback yet."));
  });
})();
