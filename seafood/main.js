/* SiFood — booking slip, opening hours, scroll sunset. */
(() => {
  // Placeholder schedule: keep in sync with the hours table in index.html.
  // Day index: 0 = Sunday … 6 = Saturday. Times in Cyprus local time (Europe/Nicosia).
  const HOURS = {
    0: ["13:00", "23:00"],
    1: null, // closed
    2: ["17:00", "24:00"],
    3: ["17:00", "24:00"],
    4: ["17:00", "24:00"],
    5: ["17:00", "25:00"],
    6: ["17:00", "25:00"],
  };
  const WHATSAPP = "35725000000"; // placeholder number
  const TZ = "Europe/Nicosia";
  const LAST_SEATING_MIN = 90; // last table this many minutes before close
  const DAY_NAMES = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
  const DAY_SHORT = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
  const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmt = (min) => { const h = Math.floor(min / 60) % 24; const m = min % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`; };

  // "Now" in Limassol, independent of the visitor's own time zone.
  function cyprusNow() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const d = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day));
    return { date: d, dow: d.getUTCDay(), min: +parts.hour * 60 + +parts.minute };
  }

  /* ── booking slip ── */
  const form = document.getElementById("book");
  const daySel = document.getElementById("f-day");
  const timeSel = document.getElementById("f-time");
  const guests = document.getElementById("f-guests");
  const phone = document.getElementById("f-phone");
  const phoneErr = document.getElementById("f-phone-err");
  const fields = form.querySelector(".slip__fields");
  const done = form.querySelector(".slip__done");
  const now = cyprusNow();

  function slotsFor(offset) {
    const dow = (now.dow + offset) % 7;
    const h = HOURS[dow];
    if (!h) return [];
    let start = toMin(h[0]);
    const last = toMin(h[1]) - LAST_SEATING_MIN;
    if (offset === 0) start = Math.max(start, Math.ceil((now.min + 30) / 30) * 30);
    const out = [];
    for (let t = start; t <= last; t += 30) out.push(t);
    return out;
  }

  const days = [];
  for (let i = 0; i < 14 && days.length < 7; i++) {
    if (!slotsFor(i).length) continue;
    const d = new Date(now.date); d.setUTCDate(d.getUTCDate() + i);
    const label = i === 0 ? "Сегодня" : i === 1 ? "Завтра" : `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}, ${DAY_SHORT[d.getUTCDay()]}`;
    const long = `${i === 0 ? "сегодня, " : i === 1 ? "завтра, " : ""}${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} (${DAY_NAMES[d.getUTCDay()]})`;
    days.push({ offset: i, label, long });
  }
  daySel.innerHTML = days.map((d) => `<option value="${d.offset}">${d.label}</option>`).join("");

  function fillTimes() {
    const prev = timeSel.value;
    const slots = slotsFor(+daySel.value);
    timeSel.innerHTML = slots.map((t) => `<option value="${fmt(t)}">${fmt(t)}</option>`).join("");
    const pref = slots.map(fmt).includes(prev) ? prev : (slots.map(fmt).find((t) => t >= "19:30") || fmt(slots[0]));
    timeSel.value = pref;
  }
  daySel.addEventListener("change", fillTimes);
  fillTimes();

  function syncStepper() {
    const v = Math.min(12, Math.max(1, parseInt(guests.value, 10) || 1));
    guests.value = v;
    form.querySelector('[data-step="-1"]').disabled = v <= 1;
    form.querySelector('[data-step="1"]').disabled = v >= 12;
  }
  form.querySelectorAll(".stepper__btn").forEach((b) => b.addEventListener("click", () => {
    guests.value = (parseInt(guests.value, 10) || 1) + Number(b.dataset.step);
    syncStepper();
  }));
  guests.addEventListener("change", syncStepper);
  syncStepper();

  const phoneField = phone.closest(".field");
  function phoneProblem() {
    const digits = phone.value.replace(/\D/g, "");
    if (!digits) return "Нужен телефон, чтобы подтвердить стол";
    if (digits.length < 8) return "Похоже, в номере не хватает цифр";
    return "";
  }
  function showPhone(msg) {
    phoneErr.textContent = msg;
    phoneField.classList.toggle("is-invalid", !!msg);
    phone.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  phone.addEventListener("input", () => { if (phoneField.classList.contains("is-invalid")) showPhone(phoneProblem()); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const problem = phoneProblem();
    showPhone(problem);
    if (problem) { phone.focus(); return; }
    const day = days.find((d) => d.offset === +daySel.value);
    const n = +guests.value;
    const who = n === 1 ? "1 гость" : n < 5 ? `${n} гостя` : `${n} гостей`;
    const msg = `Здравствуйте! Хочу забронировать стол в SiFood: ${day.long}, ${timeSel.value}, ${who}. Телефон: ${phone.value.trim()}`;
    done.querySelector(".slip__done-text").textContent = `${day.label}, ${timeSel.value}, ${who}. Отправьте заявку, и мы подтвердим стол.`;
    done.querySelector(".slip__done-link").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    fields.hidden = true; fields.style.display = "none";
    done.hidden = false;
    done.querySelector(".slip__done-link").focus();
  });
  done.querySelector(".slip__again").addEventListener("click", () => {
    done.hidden = true; fields.hidden = false; fields.style.display = "";
    daySel.focus();
  });

  /* ── open now? ── */
  const nowEl = document.getElementById("hours-now");
  const rows = document.querySelectorAll(".hours tbody tr");
  const rowForDow = { 2: 0, 3: 0, 4: 0, 5: 1, 6: 1, 0: 2, 1: 3 };
  rows[rowForDow[now.dow]]?.classList.add("is-today");
  (function status() {
    const today = HOURS[now.dow];
    const yest = HOURS[(now.dow + 6) % 7];
    if (yest && toMin(yest[1]) > 1440 && now.min < toMin(yest[1]) - 1440) {
      nowEl.textContent = `Сейчас открыто, до ${fmt(toMin(yest[1]))}`; return;
    }
    if (today && now.min >= toMin(today[0]) && now.min < toMin(today[1])) {
      nowEl.textContent = `Сейчас открыто, до ${fmt(toMin(today[1]))}`; return;
    }
    if (today && now.min < toMin(today[0])) { nowEl.textContent = `Сегодня откроемся в ${today[0]}`; return; }
    for (let i = 1; i < 8; i++) {
      const h = HOURS[(now.dow + i) % 7];
      if (h) { const name = DAY_NAMES[(now.dow + i) % 7];
        const when = i === 1 ? "завтра" : `${name === "вторник" ? "во" : "в"} ${name.replace(/а$/, "у")}`;
        nowEl.textContent = `Откроемся ${when} в ${h[0]}`; return; }
    }
  })();

  /* ── scroll sunset: the sun sinks into the bay as the poster leaves ── */
  const poster = document.querySelector(".poster");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let ticking = false;
  function paint() {
    ticking = false;
    if (reduce.matches) { poster.style.setProperty("--p", 0); return; }
    const h = poster.offsetHeight;
    const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.45)));
    poster.style.setProperty("--p", p.toFixed(3));
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  reduce.addEventListener?.("change", paint);
  paint();
})();
