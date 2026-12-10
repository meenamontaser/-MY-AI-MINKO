import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const authBox = document.querySelector("#auth");
const workBox = document.querySelector("#workspace");
const authMsg = document.querySelector("#authMsg");
const taskMsg = document.querySelector("#taskMsg");
const answer = document.querySelector("#answer");
const loginBtn = document.querySelector("#login");

const configured = firebaseConfig.apiKey !== "PASTE_YOUR_WEB_API_KEY"
  && firebaseConfig.messagingSenderId !== "PASTE_YOUR_SENDER_ID"
  && firebaseConfig.appId !== "PASTE_YOUR_APP_ID";

if (!configured) {
  authMsg.textContent = "أكمل بيانات Firebase في الملف public/firebase-config.js ثم أعد تحميل الصفحة.";
  loginBtn.disabled = true;
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  loginBtn.addEventListener("click", async () => {
    authMsg.textContent = "جارٍ تسجيل الدخول...";
    loginBtn.disabled = true;
    try {
      await signInWithEmailAndPassword(auth,
        document.querySelector("#email").value.trim(),
        document.querySelector("#password").value);
      authMsg.textContent = "";
    } catch (e) {
      authMsg.textContent = friendlyError(e.code);
    } finally { loginBtn.disabled = false; }
  });

  document.querySelector("#logout").addEventListener("click", () => signOut(auth));
  onAuthStateChanged(auth, user => {
    authBox.classList.toggle("hidden", !!user);
    workBox.classList.toggle("hidden", !user);
    if (user) document.querySelector("#account").textContent = `تم تسجيل الدخول: ${user.email}`;
  });
}

document.querySelector("#send").addEventListener("click", () => {
  const value = document.querySelector("#prompt").value.trim();
  taskMsg.textContent = "";
  answer.textContent = "";
  if (!value) { taskMsg.textContent = "اكتب المهمة أولًا."; return; }
  taskMsg.textContent = "واجهة استقبال المهمة جاهزة، لكن محرك الذكاء الاصطناعي والتنفيذ لم يتم توصيلهما بعد.";
});

function friendlyError(code) {
  const map = {
    "auth/invalid-credential": "البريد أو كلمة المرور غير صحيحين.",
    "auth/invalid-email": "صيغة البريد الإلكتروني غير صحيحة.",
    "auth/too-many-requests": "محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.",
    "auth/network-request-failed": "تعذر الاتصال بالإنترنت."
  };
  return map[code] || `تعذر تسجيل الدخول (${code || "unknown"}).`;
}
