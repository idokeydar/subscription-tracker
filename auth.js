// The sign-in and sign-up pages.
const isSignup = /signup/.test(location.pathname);
const form = $("auth");

if (location.hash === "#expired") show("That link has expired or was already used. Sign in, or create the account again.", true);

db.auth.getSession().then(({ data }) => {
  if (data.session) location.replace("dashboard");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const { email, password } = Object.fromEntries(new FormData(form));
  run(form.querySelector("button"), async () => {
    if (!isSignup) {
      await ask(db.auth.signInWithPassword({ email, password }));
      return location.replace("dashboard");
    }
    const { session } = await ask(db.auth.signUp({
      email, password, options: { emailRedirectTo: new URL("dashboard", location.href).href },
    }));
    if (session) return location.replace("dashboard");
    form.reset();
    show("Check your email and open the link to finish. If you already have an account, sign in instead.");
  });
});
