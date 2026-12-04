
const SUPABASE_URL = "https://rqcmilvorfaunxazdwur.supabase.co";
const SUPABASE_KEY = "sb_publishable_YRptObUlO9s7Pw_UqkZVJQ_woo-oJKJ";

const client = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
window.supabaseClient = client;
const emailInput = document.getElementById("auth-email");
const passwordInput = document.getElementById("auth-password");
const message = document.getElementById("auth-message");
const userInfo = document.getElementById("auth-user");

function showMessage(text) {
  message.textContent = text;
}

document.getElementById("signup-btn").addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || password.length < 6) {
    showMessage("Укажи email и пароль не короче 6 символов.");
    return;
  }

  showMessage("Создаём аккаунт...");

  const { error } = await client.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: "https://ma-g-ik.github.io/my-app/"
    }
  });

  if (error) {
    showMessage("Ошибка: " + error.message);
  } else {
    showMessage("Проверь почту и подтверди регистрацию по ссылке из письма.");
  }
});

document.getElementById("signin-btn").addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  showMessage("Выполняем вход...");

  const { error } = await client.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    showMessage("Ошибка входа: " + error.message);
  }
});

document.getElementById("signout-btn").addEventListener("click", async () => {
  const { error } = await client.auth.signOut();
  if (error) showMessage("Ошибка выхода: " + error.message);
});

function updateUser(user) {
  if (user) {
    userInfo.textContent = "Ты вошла как: " + user.email;
    document.getElementById("signout-btn").hidden = false;
  } else {
    userInfo.textContent = "Ты пока не вошла в аккаунт.";
    document.getElementById("signout-btn").hidden = true;
  }
}

client.auth.getSession().then(({ data }) => {
  updateUser(data.session?.user ?? null);
});

client.auth.onAuthStateChange((_event, session) => {
  updateUser(session?.user ?? null);
});
