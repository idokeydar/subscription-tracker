// The "Save" button under the results. This page can't send data anywhere, so the list waits
// in localStorage until the dashboard moves it into the account.
let found = [];

window.onResults = (data) => {
  found = data.subscriptions.filter((sub) => sub.active);
  $("save").hidden = !found.length;
};

$("save-button").addEventListener("click", () => {
  const list = found.map((sub) => {
    const yearly = sub.frequency === "annual";
    return {
      id: crypto.randomUUID(), // lets a repeated import be recognized
      name: sub.name,
      price: yearly ? sub.annual_cost : sub.monthly_cost,
      currency: "USD",
      billing_cycle: yearly ? "yearly" : "monthly",
      next_renewal: sub.next_charge,
    };
  });
  try {
    localStorage.setItem("subscription-tracker:subscriptions", JSON.stringify(list));
    location.href = "dashboard";
  } catch {
    $("save-message").textContent = "Your browser blocked saving. Turn off private browsing, then try again.";
  }
});
