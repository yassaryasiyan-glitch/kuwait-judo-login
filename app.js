(() => {
  const I18N = {
    ar: {
      pageTitle: "الاتحاد الكويتي للجودو | نظام تسجيل الأندية 2026/2027",
      fedName: "الاتحاد الكويتي للجودو",
      fedSub: "عضو الاتحاد العربي · الآسيوي · الدولي",
      systemTitle: "نظام تسجيل الأندية",
      seasonLabel: "للموسم الرياضي 2026 / 2027",
      welcome: "مرحباً بك في البوابة الرسمية",
      loginTitle: "تسجيل الدخول",
      usernameLabel: "اسم المستخدم",
      usernamePlaceholder: "judo2027",
      passwordLabel: "كلمة المرور",
      submitBtn: "تسجيل الدخول",
      signingIn: "جارٍ التحقق...",
      forgotLink: "نسيت كلمة المرور؟ الاستعادة برمز الاسترداد",
      kuwaitTz: "بتوقيت الكويت",
      devBy: "تصميم وتطوير:",
      showPass: "إظهار كلمة المرور",
      hidePass: "إخفاء كلمة المرور",
      errUserReq: "يرجى إدخال اسم المستخدم.",
      errPassReq: "يرجى إدخال كلمة المرور.",
      errPassShort: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
      successTitle: "تم تسجيل الدخول بنجاح",
      successDesc: (u) => `أهلاً بك، تم التحقق من حساب «${u}» للموسم الرياضي 2026/2027.`,
      demoNote: "معاينة تفاعلية للواجهة — يمكن ربط النموذج مباشرة بواجهة البرمجة الخاصة بكم.",
      backToLogin: "العودة إلى صفحة الدخول",
      recoveryTitle: "استعادة كلمة المرور",
      recoveryDesc: "أدخل اسم المستخدم ورمز الاسترداد المسلّم لإدارة النادي لإعادة تعيين كلمة المرور.",
      recoveryCodeLabel: "رمز الاسترداد",
      cancel: "إلغاء",
      verifyCode: "تحقق من الرمز",
      recoveryErr: "يرجى إدخال اسم المستخدم ورمز الاسترداد.",
      recoveryOk: (u) => `تم استلام رمز الاسترداد للحساب «${u}» بنجاح. يرجى متابعة تعيين كلمة المرور الجديدة.`
    },
    en: {
      pageTitle: "Kuwaiti Judo Federation | Clubs Registration 2026/2027",
      fedName: "Kuwaiti Judo Federation",
      fedSub: "Member of AJF · JUA · IFJ",
      systemTitle: "Clubs Registration System",
      seasonLabel: "2026 / 2027 Sports Season",
      welcome: "Welcome to the official portal",
      loginTitle: "Sign In",
      usernameLabel: "Username",
      usernamePlaceholder: "judo2027",
      passwordLabel: "Password",
      submitBtn: "Sign In",
      signingIn: "Signing in...",
      forgotLink: "Forgot password? Recover with recovery code",
      kuwaitTz: "Kuwait Time",
      devBy: "Designed & developed by:",
      showPass: "Show password",
      hidePass: "Hide password",
      errUserReq: "Please enter your username.",
      errPassReq: "Please enter your password.",
      errPassShort: "Password must be at least 6 characters long.",
      successTitle: "Signed in successfully",
      successDesc: (u) => `Welcome! Account "${u}" has been verified for the 2026/2027 season.`,
      demoNote: "Interactive UI preview — ready to connect directly to your authentication API.",
      backToLogin: "Back to Sign In",
      recoveryTitle: "Password Recovery",
      recoveryDesc: "Enter your username and the recovery code issued to your club to reset your password.",
      recoveryCodeLabel: "Recovery Code",
      cancel: "Cancel",
      verifyCode: "Verify Code",
      recoveryErr: "Please enter both username and recovery code.",
      recoveryOk: (u) => `Recovery code received for "${u}". You may proceed to set a new password.`
    }
  };

  let currentLang = "ar";
  let lastSignedUser = "";

  const html = document.documentElement;
  const langArBtn = document.getElementById("langArBtn");
  const langEnBtn = document.getElementById("langEnBtn");
  const clockEl = document.getElementById("kuwaitClock");

  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const usernameError = document.getElementById("usernameError");
  const passwordError = document.getElementById("passwordError");
  const loginAlert = document.getElementById("loginAlert");
  const togglePasswordBtn = document.getElementById("togglePassword");
  const eyeIcon = togglePasswordBtn.querySelector(".icon-eye");
  const eyeOffIcon = togglePasswordBtn.querySelector(".icon-eye-off");
  const submitBtn = document.getElementById("submitBtn");
  const btnSpinner = submitBtn.querySelector(".btn-spinner");
  const btnText = submitBtn.querySelector(".btn-text");

  const loginView = document.getElementById("loginView");
  const successView = document.getElementById("successView");
  const successDesc = document.getElementById("successDesc");
  const backToLoginBtn = document.getElementById("backToLoginBtn");

  const recoveryModal = document.getElementById("recoveryModal");
  const openRecoveryBtn = document.getElementById("openRecoveryBtn");
  const closeRecoveryBtn = document.getElementById("closeRecoveryBtn");
  const cancelRecoveryBtn = document.getElementById("cancelRecoveryBtn");
  const recoveryForm = document.getElementById("recoveryForm");
  const recUsername = document.getElementById("recUsername");
  const recCode = document.getElementById("recCode");
  const recoveryAlert = document.getElementById("recoveryAlert");

  function updateClock() {
    const now = new Date();
    const locale = currentLang === "ar" ? "ar-KW" : "en-GB";
    const formatter = new Intl.DateTimeFormat(locale, {
      timeZone: "Asia/Kuwait",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
    clockEl.textContent = formatter.format(now);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    langArBtn.classList.toggle("is-active", lang === "ar");
    langArBtn.setAttribute("aria-pressed", String(lang === "ar"));
    langEnBtn.classList.toggle("is-active", lang === "en");
    langEnBtn.setAttribute("aria-pressed", String(lang === "en"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (typeof dict[key] === "string") {
        el.placeholder = dict[key];
      }
    });

    const isVisible = passwordInput.type === "text";
    togglePasswordBtn.setAttribute("aria-label", isVisible ? dict.hidePass : dict.showPass);

    if (lastSignedUser && !successView.hidden) {
      successDesc.textContent = dict.successDesc(lastSignedUser);
    }

    clearErrors();
    updateClock();
  }

  function clearErrors() {
    usernameInput.classList.remove("is-invalid");
    passwordInput.classList.remove("is-invalid");
    usernameError.hidden = true;
    passwordError.hidden = true;
    loginAlert.hidden = true;
  }

  function setLoading(loading) {
    submitBtn.disabled = loading;
    btnSpinner.hidden = !loading;
    btnText.textContent = loading ? I18N[currentLang].signingIn : I18N[currentLang].submitBtn;
  }

  langArBtn.addEventListener("click", () => applyLanguage("ar"));
  langEnBtn.addEventListener("click", () => applyLanguage("en"));

  togglePasswordBtn.addEventListener("click", () => {
    const show = passwordInput.type === "password";
    passwordInput.type = show ? "text" : "password";
    eyeIcon.hidden = show;
    eyeOffIcon.hidden = !show;
    togglePasswordBtn.setAttribute("aria-pressed", String(show));
    togglePasswordBtn.setAttribute("aria-label", show ? I18N[currentLang].hidePass : I18N[currentLang].showPass);
  });

  usernameInput.addEventListener("input", () => {
    usernameInput.classList.remove("is-invalid");
    usernameError.hidden = true;
    loginAlert.hidden = true;
  });

  passwordInput.addEventListener("input", () => {
    passwordInput.classList.remove("is-invalid");
    passwordError.hidden = true;
    loginAlert.hidden = true;
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const dict = I18N[currentLang];
    const user = usernameInput.value.trim();
    const pass = passwordInput.value;
    let valid = true;

    if (!user) {
      usernameInput.classList.add("is-invalid");
      usernameError.textContent = dict.errUserReq;
      usernameError.hidden = false;
      valid = false;
    }

    if (!pass) {
      passwordInput.classList.add("is-invalid");
      passwordError.textContent = dict.errPassReq;
      passwordError.hidden = false;
      valid = false;
    } else if (pass.length < 6) {
      passwordInput.classList.add("is-invalid");
      passwordError.textContent = dict.errPassShort;
      passwordError.hidden = false;
      valid = false;
    }

    if (!valid) {
      (!user ? usernameInput : passwordInput).focus();
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      lastSignedUser = user;
      successDesc.textContent = dict.successDesc(user);
      loginView.hidden = true;
      successView.hidden = false;
    }, 850);
  });

  backToLoginBtn.addEventListener("click", () => {
    successView.hidden = true;
    loginView.hidden = false;
    passwordInput.value = "";
    usernameInput.focus();
  });

  function openModal() {
    recoveryAlert.hidden = true;
    recUsername.value = usernameInput.value.trim();
    recCode.value = "";
    recoveryModal.hidden = false;
    (recUsername.value ? recCode : recUsername).focus();
  }

  function closeModal() {
    recoveryModal.hidden = true;
    openRecoveryBtn.focus();
  }

  openRecoveryBtn.addEventListener("click", openModal);
  closeRecoveryBtn.addEventListener("click", closeModal);
  cancelRecoveryBtn.addEventListener("click", closeModal);

  recoveryModal.addEventListener("click", (e) => {
    if (e.target === recoveryModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !recoveryModal.hidden) closeModal();
  });

  recoveryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = I18N[currentLang];
    const u = recUsername.value.trim();
    const c = recCode.value.trim();

    if (!u || !c) {
      recoveryAlert.classList.remove("is-success");
      recoveryAlert.textContent = dict.recoveryErr;
      recoveryAlert.hidden = false;
      return;
    }

    recoveryAlert.classList.add("is-success");
    recoveryAlert.textContent = dict.recoveryOk(u);
    recoveryAlert.hidden = false;
  });

  applyLanguage("ar");
  window.setInterval(updateClock, 1000);
})();
