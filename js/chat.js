/* Chat box in the bottom-right corner of every page. Answers come from netlify/functions/chat/chat.mjs.
   Nothing typed here is saved, or sent to Google Analytics or Google Ads. */
(() => {
  "use strict";
  const script = document.currentScript;
  const api = new URL("/api/chat", script.src).href;
  const phone = script.dataset.phone;
  const tel = script.dataset.tel;
  const onBook = !!document.getElementById("book");
  const PROBLEM = `Sorry, I couldn't answer that. Please call or text us at ${phone}.`;
  const starters = ["What do you clean?", "How much does it cost?", "How long does it take?"];

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  const root = el("div", `chat${onBook ? " chat--book" : ""}`);
  root.innerHTML = `
    <section class="chat__panel" id="chat-panel" role="dialog" aria-labelledby="chat-title" hidden>
      <header class="chat__head">
        <div><h2 id="chat-title">Ask us anything</h2><p>AI assistant. It can make mistakes.</p></div>
        <button type="button" class="chat__close" aria-label="Close chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </header>
      <div class="chat__log" role="log" aria-live="polite" tabindex="0" aria-label="Conversation"></div>
      <form class="chat__form">
        <label class="chat__sr" for="chat-input">Your question</label>
        <input id="chat-input" type="text" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Type your question">
        <button type="submit" class="btn">Send</button>
      </form>
      <p class="chat__foot">Want a person? <a href="tel:${tel}">Call</a> or <a href="sms:${tel}">text ${phone}</a></p>
    </section>
    <button type="button" class="btn chat__open" aria-expanded="false" aria-controls="chat-panel">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg><span>Ask a question</span>
    </button>`;
  document.body.append(root);

  const panel = root.querySelector(".chat__panel");
  const opener = root.querySelector(".chat__open");
  const log = root.querySelector(".chat__log");
  const form = root.querySelector(".chat__form");
  const input = form.querySelector("input");
  const send = form.querySelector("button");
  let history = [];
  let busy = false;

  const add = (who, text) => {
    const m = el("p", `chat__msg chat__msg--${who}`, text);
    log.append(m);
    log.scrollTop = log.scrollHeight;
    return m;
  };

  const toggle = (open) => {
    panel.hidden = !open;
    opener.hidden = open;
    opener.setAttribute("aria-expanded", String(open));
    if (!open) return opener.focus();
    if (!log.children.length) {
      add("bot", "Hi! What would you like to know about our cleaning?");
      const row = el("div", "chat__starters");
      starters.forEach((q) => {
        const b = el("button", "", q);
        b.type = "button";
        b.addEventListener("click", () => ask(q));
        row.append(b);
      });
      log.append(row);
    }
    input.focus();
  };

  const ask = async (question) => {
    const q = question.trim();
    if (!q || busy) return;
    busy = true;
    send.disabled = true;
    input.value = "";
    log.querySelector(".chat__starters")?.remove();
    add("me", q);
    const wait = add("bot", "Typing…");
    wait.classList.add("chat__msg--wait");
    const messages = [...history, { role: "user", content: q }].slice(-13);
    let answer = "";
    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages }),
        signal: AbortSignal.timeout(25000),
      });
      if (res.status === 429) answer = `That's a lot of questions at once. Please wait a minute, or call or text us at ${phone}.`;
      else if (res.ok) {
        const text = (await res.json()).reply;
        if (typeof text === "string" && text) {
          answer = text;
          history = [...messages, { role: "assistant", content: text }];
        }
      }
    } catch {}
    wait.remove();
    add("bot", answer || PROBLEM);
    busy = false;
    send.disabled = false;
    if (!panel.hidden) input.focus();
  };

  opener.addEventListener("click", () => toggle(true));
  root.querySelector(".chat__close").addEventListener("click", () => toggle(false));
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
})();
