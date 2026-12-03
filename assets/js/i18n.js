/* ==========================================================================
   Short strings the landing page script builds at runtime (trial verdicts,
   form messages, the sound button). The site is Taglish only; everything else
   is written straight in the HTML. {n}, {ms} etc. are filled in by t().
   ========================================================================== */
(function () {
  "use strict";

  var UI = {
    sndOff: "Sound off", sndOn: "Sound on",
    ready: "Ready", strike: "Taga {n} / {t}", done: "Tapos",
    start: "Simulan", again: "Ulit",
    earlyL: "Too early", earlyS: "He read you, kaya pinigil niya ang taga.",
    hitL: "Tinamaan ka", hitS: "The blade landed.",
    perfectL: "Perfect", perfectS: "Perfect na sangga · {ms} ms before it landed",
    goodL: "Sangga", goodS: "Blocked, {ms} ms too early. May konting damage.",
    sumPerfect: "perfect na sangga", sumClosest: " · closest: {ms} ms before it landed",
    sumT1: "Maestro.", sumT2: "Handa ka na.", sumT3: "Tuturuan ka ng Tondo.",
    sumCta: "Manumpa at lumaban nang totoo →",
    missing: "Still missing: {list}.", mName: "your name", mEmail: "a valid email", mAge: "your age confirmation", mConsent: "your consent",
    submit: "Tatakan ang panunumpa", sealing: "Tinatatakan…",
    sendFail: "Hindi naipadala. Check your connection and try again."
  };

  window.I18N = {
    lang: "fil",
    t: function (key, vars) {
      var s = UI[key] != null ? UI[key] : key;
      if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
      return s;
    },
    onChange: function () {}
  };
})();
