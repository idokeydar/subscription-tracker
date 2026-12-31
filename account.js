// Shared by the sign-in, dashboard and admin pages.
// Hiding a page here is only for looks. The rules in supabase/migrations protect the data.
const $ = (id) => document.getElementById(id);
const PENDING = "subscription-tracker:subscriptions"; // written by save.js
const db = supabase.createClient(SUPABASE.url, SUPABASE.key);

function element(tag, text, className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function show(text, isError = false, id = "message") {
  $(id).textContent = text;
  $(id).classList.toggle("error", isError);
}

// Runs one request at a time per button and puts any problem on the page.
async function run(button, work, messageId = "message") {
  button.disabled = true;
  show("", false, messageId);
  try {
    await work();
  } catch (error) {
    if (error.code === "PGRST301" || error.code === "PGRST303") return leave(); // the session is no longer valid
    const offline = error.name === "AuthRetryableFetchError" || /fetch/i.test(error.message);
    show(offline ? "Couldn't reach the server. Check your connection, then try again." : error.message, true, messageId);
  } finally {
    button.disabled = false;
  }
}

// Supabase returns errors instead of throwing them.
async function ask(request) {
  const { data, error } = await request;
  if (error) throw error;
  return data;
}

async function leave() {
  await db.auth.signOut({ scope: "local" });
  location.replace("login");
}

// Returns the signed-in user, or goes to the sign-in page.
async function requireUser() {
  if (window.top !== window.self) return null; // another site is showing this page in a frame
  const badLink = new URLSearchParams(location.hash.slice(1)).has("error");
  const { data } = await db.auth.getSession();
  if (!data.session) {
    location.replace(badLink ? "login#expired" : "login");
    return null;
  }
  $("sign-out").addEventListener("click", leave);
  db.auth.onAuthStateChange((event) => { // also fires when another tab signs out
    if (event === "SIGNED_OUT") location.replace("login");
  });
  return data.session.user;
}
