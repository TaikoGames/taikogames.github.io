(function () {
  // Where the link below everything else leads. Empty: there is no link. The game has its own in DA_Shared_Server.
  var donations = "https://www.paypal.com/donate/?hosted_button_id=TP98H8LDT669N";
  var donate = { es: "Donar con PayPal", en: "Donate with PayPal" };
  // Each page says in its own words what it invites to, and how many letters its codes have.
  var words = window.invitation.words;
  // The letters a code can have are those of LeagueRules.CodeLetters and LiveCode.Letters, which are the same.
  var found = new RegExp("[?&]join-([A-HJKMNP-Z2-9]{" + window.invitation.length + "})(?![A-Z0-9])", "i").exec(location.search);
  var code = found && found[1].toUpperCase();
  var android = /Android/i.test(navigator.userAgent);
  var missing = /[?&]missing(&|$)/.test(location.search);
  var language = /^es/i.test(navigator.language || "") ? "es" : "en";
  var get = function (id) { return document.getElementById(id); };

  function draw() {
    var w = words[language];
    document.documentElement.lang = language;
    document.querySelectorAll("[data-language]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.language === language)); });
    document.body.classList.toggle("missing", !!code && android && missing);
    get("title").textContent = !code ? w.bare : missing ? w.missing : w.title;
    get("help").innerHTML = !code ? w.none : !android ? w.other : missing ? w.install : w.phone;
    get("donate").hidden = !donations;
    get("donate").href = donations;
    get("donate").textContent = donate[language];
    get("code").hidden = !code;
    get("open").hidden = !code || !android;
    if (!code) return;
    get("letters").textContent = code;
    get("hint").textContent = w.code;
    get("open").textContent = w.open;
    // Without the game, the browser goes to the fallback instead of to a shop where it is not yet.
    var fallback = location.origin + location.pathname + "?join-" + code + "&missing";
    get("open").href = "intent://join-" + code + "#Intent;scheme=infernoball;package=com.taikogames.infernoball;S.browser_fallback_url=" + encodeURIComponent(fallback) + ";end";
  }

  document.querySelectorAll("[data-language]").forEach(function (b) { b.addEventListener("click", function () { language = b.dataset.language; draw(); }); });
  get("code").addEventListener("click", function () {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(code).then(function () {
      get("hint").textContent = words[language].copied;
      setTimeout(function () { get("hint").textContent = words[language].code; }, 1800);
    }, function () {});
  });
  draw();
})();
