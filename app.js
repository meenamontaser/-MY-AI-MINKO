
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import { firebaseConfig } from "./firebase-config.js";

const WORKER_URL =
  "https://my-ai-minko.meenamontaser2018.workers.dev/chat";

const authBox = document.querySelector("#auth");
const workBox = document.querySelector("#workspace");
const authMsg = document.querySelector("#authMsg");
const taskMsg = document.querySelector("#taskMsg");
const answer = document.querySelector("#answer");

const loginBtn = document.querySelector("#login");
const sendBtn = document.querySelector("#send");
const logoutBtn = document.querySelector("#logout");

let currentUser = null;

const configured =
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId === "my-ai-minko" &&
  firebaseConfig.appId;

if (!configured) {
  authMsg.textContent =
    "بيانات Firebase غير مكتملة. راجع ملف firebase-config.js.";
  loginBtn.disabled = true;
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  loginBtn.addEventListener("click", async () => {
    authMsg.textContent = "جارٍ تسجيل الدخول...";
    loginBtn.disabled = true;

    try {
      await signInWithEmailAndPassword(
        auth,
        document.querySelector("#email").value.trim(),
        document.querySelector("#password").value
      );

      authMsg.textContent = "";
    } catch (error) {
      authMsg.textContent = friendlyError(error.code);
    } finally {
      loginBtn.disabled = false;
    }
  });

  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
  });

  onAuthStateChanged(auth, user => {
    currentUser = user;

    authBox.classList.toggle("hidden", !!user);
    workBox.classList.toggle("hidden", !user);

    if (user) {
      document.querySelector("#account").textContent =
        `تم تسجيل الدخول: ${user.email}`;
    }
  });
}

sendBtn.addEventListener("click", async () => {
  const value = document.querySelector("#prompt").value.trim();

  taskMsg.textContent = "";
  answer.textContent = "";

  if (!value) {
    taskMsg.textContent = "اكتب المهمة أولًا.";
    return;
  }

  if (!currentUser) {
    taskMsg.textContent = "سجل الدخول أولًا.";
    return;
  }

  sendBtn.disabled = true;
  taskMsg.textContent =
    "جاري إرسال المهمة إلى محرك الذكاء الاصطناعي...";

  try {
    const token = await currentUser.getIdToken();

    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        message: value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `خطأ رقم ${response.status}`);
    }

    answer.textContent = data.answer || "لم يصل رد من المحرك.";
    taskMsg.textContent = "تم استلام الرد بنجاح.";

  } catch (error) {
    console.error(error);
    taskMsg.textContent =
      "تعذر تنفيذ الطلب: " + error.message;
  } finally {
    sendBtn.disabled = false;
  }
});

function friendlyError(code) {
  const map = {
    "auth/invalid-credential":
      "البريد أو كلمة المرور غير صحيحين.",
    "auth/invalid-email":
      "صيغة البريد الإلكتروني غير صحيحة.",
    "auth/too-many-requests":
      "محاولات كثيرة. انتظر قليلًا.",
    "auth/network-request-failed":
      "تعذر الاتصال بالإنترنت."
  };

  return map[code] || `تعذر تسجيل الدخول (${code || "unknown"}).`;
}
