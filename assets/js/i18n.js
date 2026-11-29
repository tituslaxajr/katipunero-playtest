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
    earlyL: "Masyadong maaga", earlyS: "Nabasa ka niya, kaya pinigil niya ang taga.",
    hitL: "Tinamaan ka", hitS: "Tumama ang talim.",
    perfectL: "Perfect", perfectS: "Perfect na sangga · {ms} ms bago tumama",
    goodL: "Sangga", goodS: "Nasalag, {ms} ms na maaga. May kaunting damage.",
    sumPerfect: "perfect na sangga", sumClosest: " · pinakamalapit: {ms} ms bago tumama",
    sumT1: "Maestro.", sumT2: "Handa ka na.", sumT3: "Tuturuan ka ng Tondo.",
    sumCta: "Manumpa at lumaban nang totoo →",
    missing: "Kulang pa: {list}.", mName: "pangalan mo", mEmail: "valid na email", mAge: "pagkumpirma ng edad mo", mConsent: "pagpayag mo",
    submit: "Tatakan ang panunumpa", sealing: "Tinatatakan…",
    sendFail: "Hindi naipadala. I-check ang connection mo at subukan ulit."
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
