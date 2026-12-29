"use strict";
// The list is in the part of the address after "#", which browsers do not send to the server.
// The format is written by ListLink.swift in the app. Sent links live forever: keep reading version 1.
// Version 2 has cards in more than one language: "ru/" before the token is a Russian translation, none a Ukrainian one.
const TEXTS = {
  en: {
    "title": "Word list",
    "words": "Words: ",
    "open": "Open in YouWords",
    "hint": "The button works if YouWords is on this iPhone or iPad. If nothing opens, open this page in Safari.",
    "other": "To add these words to your cards, open this link on an iPhone or iPad with YouWords.",
    "bad": "This link has no word list in it. It may have been copied only in part: ask for it again.",
    "old": "This browser is too old for this page. Update it or open the link in another one.",
    "about": "YouWords is an English dictionary with Ukrainian or Russian translations and flashcards for iPhone and iPad."
  },
  uk: {
    "title": "\u0421\u043f\u0438\u0441\u043e\u043a \u0441\u043b\u0456\u0432",
    "words": "\u0421\u043b\u0456\u0432: ",
    "open": "\u0412\u0456\u0434\u043a\u0440\u0438\u0442\u0438 \u0443 \u0412\u0438\u0421\u043b\u043e\u0432\u0456",
    "hint": "\u041a\u043d\u043e\u043f\u043a\u0430 \u043f\u0440\u0430\u0446\u044e\u0454, \u044f\u043a\u0449\u043e \u043d\u0430 \u0446\u044c\u043e\u043c\u0443 iPhone \u0447\u0438 iPad \u0454 \u0412\u0438\u0421\u043b\u0456\u0432. \u042f\u043a\u0449\u043e \u043d\u0456\u0447\u043e\u0433\u043e \u043d\u0435 \u0432\u0456\u0434\u043a\u0440\u0438\u043b\u043e\u0441\u044f, \u0432\u0456\u0434\u043a\u0440\u0438\u0439\u0442\u0435 \u0446\u044e \u0441\u0442\u043e\u0440\u0456\u043d\u043a\u0443 \u0432 Safari.",
    "other": "\u0429\u043e\u0431 \u0434\u043e\u0434\u0430\u0442\u0438 \u0446\u0456 \u0441\u043b\u043e\u0432\u0430 \u0434\u043e \u043a\u0430\u0440\u0442\u043e\u043a, \u0432\u0456\u0434\u043a\u0440\u0438\u0439\u0442\u0435 \u0446\u0435 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u043d\u0430 iPhone \u0447\u0438 iPad, \u0434\u0435 \u0454 \u0412\u0438\u0421\u043b\u0456\u0432.",
    "bad": "\u0423 \u0446\u044c\u043e\u043c\u0443 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u0456 \u043d\u0435\u043c\u0430\u0454 \u0441\u043f\u0438\u0441\u043a\u0443 \u0441\u043b\u0456\u0432. \u041c\u043e\u0436\u043b\u0438\u0432\u043e, \u0432\u043e\u043d\u043e \u0441\u043a\u043e\u043f\u0456\u0439\u043e\u0432\u0430\u043d\u0435 \u043d\u0435 \u043f\u043e\u0432\u043d\u0456\u0441\u0442\u044e: \u043f\u043e\u043f\u0440\u043e\u0441\u0456\u0442\u044c \u043d\u0430\u0434\u0456\u0441\u043b\u0430\u0442\u0438 \u0439\u043e\u0433\u043e \u0449\u0435 \u0440\u0430\u0437.",
    "old": "\u0426\u0435\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u0441\u0442\u0430\u0440\u0438\u0439 \u0434\u043b\u044f \u0446\u0456\u0454\u0457 \u0441\u0442\u043e\u0440\u0456\u043d\u043a\u0438. \u041e\u043d\u043e\u0432\u0456\u0442\u044c \u0439\u043e\u0433\u043e \u0430\u0431\u043e \u0432\u0456\u0434\u043a\u0440\u0438\u0439\u0442\u0435 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u0432 \u0456\u043d\u0448\u043e\u043c\u0443.",
    "about": "\u0412\u0438\u0421\u043b\u0456\u0432 \u2014 \u0430\u043d\u0433\u043b\u043e-\u0443\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0438\u0439 \u0441\u043b\u043e\u0432\u043d\u0438\u043a \u0456\u0437 \u043a\u0430\u0440\u0442\u043a\u0430\u043c\u0438 \u0434\u043b\u044f iPhone \u0442\u0430 iPad."
  },
  ru: {
    "title": "\u0421\u043f\u0438\u0441\u043e\u043a \u0441\u043b\u043e\u0432",
    "words": "\u0421\u043b\u043e\u0432: ",
    "open": "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0432 YouWords",
    "hint": "\u041a\u043d\u043e\u043f\u043a\u0430 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442, \u0435\u0441\u043b\u0438 \u043d\u0430 \u044d\u0442\u043e\u043c iPhone \u0438\u043b\u0438 iPad \u0435\u0441\u0442\u044c YouWords. \u0415\u0441\u043b\u0438 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043e\u0442\u043a\u0440\u044b\u043b\u043e\u0441\u044c, \u043e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u044d\u0442\u0443 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443 \u0432 Safari.",
    "other": "\u0427\u0442\u043e\u0431\u044b \u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u044d\u0442\u0438 \u0441\u043b\u043e\u0432\u0430 \u0432 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438, \u043e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u044d\u0442\u0443 \u0441\u0441\u044b\u043b\u043a\u0443 \u043d\u0430 iPhone \u0438\u043b\u0438 iPad, \u0433\u0434\u0435 \u0435\u0441\u0442\u044c YouWords.",
    "bad": "\u0412 \u044d\u0442\u043e\u0439 \u0441\u0441\u044b\u043b\u043a\u0435 \u043d\u0435\u0442 \u0441\u043f\u0438\u0441\u043a\u0430 \u0441\u043b\u043e\u0432. \u0412\u043e\u0437\u043c\u043e\u0436\u043d\u043e, \u043e\u043d\u0430 \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0430 \u043d\u0435 \u043f\u043e\u043b\u043d\u043e\u0441\u0442\u044c\u044e: \u043f\u043e\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u043f\u0440\u0438\u0441\u043b\u0430\u0442\u044c \u0435\u0451 \u0435\u0449\u0451 \u0440\u0430\u0437.",
    "old": "\u042d\u0442\u043e\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441\u043b\u0438\u0448\u043a\u043e\u043c \u0441\u0442\u0430\u0440\u044b\u0439 \u0434\u043b\u044f \u044d\u0442\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b. \u041e\u0431\u043d\u043e\u0432\u0438\u0442\u0435 \u0435\u0433\u043e \u0438\u043b\u0438 \u043e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0443 \u0432 \u0434\u0440\u0443\u0433\u043e\u043c.",
    "about": "YouWords \u2014 \u0430\u043d\u0433\u043b\u043e-\u0440\u0443\u0441\u0441\u043a\u0438\u0439 \u0441\u043b\u043e\u0432\u0430\u0440\u044c \u0441 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430\u043c\u0438 \u0434\u043b\u044f iPhone \u0438 iPad."
  },
};
const browserLanguage = navigator.language.slice(0, 2).toLowerCase();
const pageLanguage = Object.hasOwn(TEXTS, browserLanguage) ? browserLanguage : "en";
const texts = TEXTS[pageLanguage];
const byID = (id) => document.getElementById(id);

async function unpack(payload) {
  const packed = Uint8Array.from(atob(payload.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const stream = new Blob([packed]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Response(stream).text();
}

function parse(text) {
  const [head, ...lines] = text.split("\n").map((line) => line.split("\t"));
  if (!["1", "2"].includes(head[0]) || head.length !== 2) throw new Error("not a list");
  const words = lines.filter((line) => line.length >= 2)
    .map(([token, translation, headword]) => {
      const isRussian = head[0] === "2" && token.startsWith("ru/");
      const key = (isRussian ? token.slice(3) : token).replace(/^[pvm]:/, "");
      return { headword: headword || key, translation, language: isRussian ? "ru" : "uk" };
    });
  if (!words.length) throw new Error("empty list");
  return { name: head[1] || texts.title, words };
}

function show(list, payload) {
  document.title = list.name;
  byID("name").textContent = list.name;
  byID("count").textContent = texts.words + list.words.length;
  // An iPad says it is a Mac; only the touch screen tells them apart.
  const isApple = /iPhone|iPad/.test(navigator.userAgent)
    || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  byID("hint").textContent = isApple ? texts.hint : texts.other;
  byID("open").textContent = texts.open;
  byID("open").href = "vysliv://list#" + payload;
  byID("open").hidden = !isApple;
  byID("words").replaceChildren(...list.words.map(({ headword, translation, language }) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const meaning = document.createElement("dd");
    term.textContent = headword;
    term.lang = "en";
    meaning.textContent = translation;
    meaning.lang = language;
    row.append(term, meaning);
    return row;
  }));
}

async function load() {
  document.documentElement.lang = pageLanguage;
  byID("about").textContent = texts.about;
  for (const id of ["name", "count", "message", "hint", "words"]) byID(id).replaceChildren();
  byID("open").hidden = true;
  document.title = "YouWords";
  if (!("DecompressionStream" in window)) {
    byID("message").textContent = texts.old;
    return;
  }
  const payload = location.hash.slice(1);
  try {
    show(parse(await unpack(payload)), payload);
  } catch {
    byID("name").textContent = texts.title;
    byID("message").textContent = texts.bad;
  }
}

addEventListener("hashchange", load);
load();
