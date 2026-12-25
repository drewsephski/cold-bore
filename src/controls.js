// Keep the index stable for saved preferences and room messages.
const maps = ["stage", "vote"],
  popups = ["rules", "personality", "skin", "transport", "cycle"];
export function select(id, label, items, index) {
  const popup = popups.includes(id),
    toggle = ["replays", "metrics", "minimal"].includes(id),
    cards = maps.includes(id);
  return `<div class="field ${cards ? "cards" : ""}"><span id="${id}-title">${label}</span>
 <cb-choice id="${id}" data-index="${index}" role="group" aria-labelledby="${id}-title">
 ${popup ? `<button class="trigger" aria-expanded="false" aria-controls="${id}-choices" aria-haspopup="listbox"></button>` : ""}
 ${toggle ? `<button class="switch" role="switch" aria-labelledby="${id}-title"></button>` : ""}
 <div id="${id}-choices" class="${popup ? "popup" : "segments"}" ${popup ? 'role="listbox"' : ""} aria-label="${label}" ${toggle || popup ? "hidden" : ""}>
 ${items.map((s, j) => `<button data-opt="${j}" ${popup ? 'role="option"' : ""} ${cards ? 'class="card art' + (j - (id === "vote" ? 1 : 0)) + '"' : ""}>${s}</button>`).join("")}</div>
 </cb-choice></div>`;
}
class Choice extends HTMLElement {
  get options() {
    return [...this.querySelectorAll("[data-opt]")];
  }
  get selectedIndex() {
    return Number(this.dataset.index);
  }
  set selectedIndex(v) {
    this.dataset.index = String(v);
    for (const [i, b] of this.options.entries()) {
      b.setAttribute(
        this.trigger ? "aria-selected" : "aria-pressed",
        String(i === v),
      );
      b.tabIndex = i === v ? 0 : -1;
    }
    const text = this.options[v]?.textContent || "";
    if (this.trigger) this.trigger.textContent = text;
    if (this.switch) {
      this.switch.textContent = text;
      this.switch.setAttribute(
        "aria-checked",
        String(this.id === "replays" ? !v : !!v),
      );
    }
  }
  connectedCallback() {
    // The HTML parser may still be inserting the options when upgrading a node.
    queueMicrotask(() => {
      if (!this.isConnected) return;
      this.trigger = this.querySelector(".trigger");
      this.switch = this.querySelector(".switch");
      this.list = this.querySelector("div");
      this.selectedIndex = this.selectedIndex;
      this.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (b === this.trigger)
          return this.list.hidden ? this.open() : this.close();
        this.pick(this.switch ? 1 - this.selectedIndex : +b.dataset.opt);
      };
      this.onmousedown = (e) => {
        if (this.trigger && e.target.closest("[data-opt]")) e.preventDefault();
      };
      this.onfocusout = (e) => {
        if (!this.contains(e.relatedTarget)) this.close(false);
      };
      this.onkeydown = (e) => {
        const k = e.key;
        if (k === "Escape" && this.trigger && !this.list.hidden) {
          e.stopPropagation();
          e.preventDefault();
          this.close();
          return;
        }
        if (
          ![
            "Home",
            "End",
            "ArrowUp",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
          ].includes(k)
        )
          return;
        e.preventDefault();
        if (this.trigger && this.list.hidden) return this.open();
        const list = this.options.filter((b) => !b.disabled);
        const d = k === "ArrowLeft" || k === "ArrowUp" ? -1 : 1;
        const i =
          k === "Home"
            ? 0
            : k === "End"
              ? list.length - 1
              : (Math.max(
                  0,
                  list.indexOf(
                    this.switch ? this.options[this.selectedIndex] : e.target,
                  ),
                ) +
                  d +
                  list.length) %
                list.length;
        if (this.trigger) list[i].focus();
        else this.pick(+list[i].dataset.opt);
      };
    });
  }
  pick(i) {
    const prev = this.selectedIndex;
    if (this.options[i]?.disabled) return;
    this.selectedIndex = i;
    this.close();
    if (!this.trigger && !this.switch) this.options[i].focus();
    if (i !== prev) this.dispatchEvent(new Event("change", { bubbles: true }));
  }
  open() {
    this.trigger.setAttribute("aria-expanded", "true");
    this.list.hidden = false;
    this.list.classList.toggle(
      "above",
      this.getBoundingClientRect().bottom + this.list.offsetHeight >
        document.getElementById("panel").getBoundingClientRect().bottom &&
        this.getBoundingClientRect().top - this.list.offsetHeight >
          document.getElementById("panel").getBoundingClientRect().top,
    );
    this.options[this.selectedIndex].focus({ preventScroll: true });
    this.list.scrollIntoView({ block: "nearest" });
  }
  close(focus = true) {
    if (!this.trigger) return;
    this.trigger.setAttribute("aria-expanded", "false");
    this.list.hidden = true;
    if (focus) this.trigger.focus({ preventScroll: true });
  }
}
customElements.define("cb-choice", Choice);
export function meters(panel) {
  for (const el of panel.querySelectorAll('input[type="range"]')) {
    const value =
      el.parentNode.querySelector("output") || document.createElement("output");
    value.htmlFor = el.id;
    el.parentNode.append(value);
    const paint = () => {
      value.value =
        el.id === "volume"
          ? Math.round(el.value * 100) + "%"
          : el.id === "fov"
            ? el.value + "°"
            : Number(el.value).toFixed(2) + "×";
      el.style.setProperty(
        "--fill",
        ((el.value - el.min) / (el.max - el.min)) * 100 + "%",
      );
    };
    el.addEventListener("input", paint);
    paint();
  }
}
export function sections(panel, initial) {
  const contents = {
    Graphics: ["quality", "fov", "metrics", "benchmark"],
    Audio: ["volume"],
    Controls: [
      "device",
      "sensitivity",
      "aimMode",
      "ads0",
      "ads1",
      "ads2",
      "ads3",
      "bind",
    ],
    Gameplay: ["power", "reticle", "cycle", "replays"],
    Interface: ["minimal", "scale", "motion"],
  };
  const tabs = document.createElement("div");
  tabs.className = "tabs";
  tabs.setAttribute("role", "group");
  tabs.ariaLabel = "Settings categories";
  panel.querySelector("h2").after(tabs);
  const entries = Object.entries(contents);
  for (const [name, ids] of entries) {
    const tab = document.createElement("button"),
      body = document.createElement("div");
    tab.textContent = name;
    tab.dataset.page = name;
    tab.setAttribute("aria-controls", "page-" + name);
    body.id = "page-" + name;
    body.className = "section";
    tabs.append(tab);
    panel.querySelector("#defaults").before(body);
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) body.append(el.closest("label,.field") || el);
    }
    tab.onclick = () => {
      for (const button of tabs.children)
        button.setAttribute("aria-pressed", String(button === tab));
      for (const page of panel.querySelectorAll(".section"))
        page.hidden = page !== body;
      panel.scrollTop = 0;
    };
  }
  tabs.querySelector('[data-page="' + initial + '"]').click();
  meters(panel);
}
