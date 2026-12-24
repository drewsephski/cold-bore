import { weapons } from "./arsenal.js";
const drawings = [
  "M6 15H24L32 11H47V8H59V12H91L96 15H109V13H115V20H95V22H63L66 36H55L51 24H41L37 34H29L32 22H23L8 27H5Z M39 11V5H51V11Z",
  "M29 11H34V8H38V11H80V8H84V19H59L55 24H47L43 36H28L34 20H29Z M49 19V22H54L56 19Z",
  "M3 18H26L36 15H67V17H101V15H117V20H72L62 24H48V30H39V23H34L30 33H23L26 23L3 28Z M31 8L39 9H53L61 6V14L53 12H47V16H42V12H31Z",
  "M15 13H48L55 10H74L76 14H90V8H94V15H106V20H75L68 23H59Q59 30 68 34L56 38Q49 34 48 23H36L31 35H22L26 22H15Z M38 14V7H51V13Z",
];
export function chooser() {
  return (
    '<fieldset id="loadout"><legend>Starting weapon</legend><div>' +
    weapons
      .map(
        (w, j) =>
          '<button type="button" data-slot="' +
          j +
          '"><b>' +
          (j + 1) +
          "</b><span>" +
          w.name +
          '</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="' +
          drawings[j] +
          '" fill-rule="evenodd"/></svg></button>',
      )
      .join("") +
    '</div><small id="spec"></small></fieldset>'
  );
}
export function choose(index, select) {
  const node = document.getElementById("loadout");
  if (!node) return;
  const list = [...node.querySelectorAll("button")];
  function show(i) {
    const w = weapons[i];
    list.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    node.querySelector("small").textContent =
      w.detail + "   /   " + w.capacity + " rounds";
  }
  list.forEach(
    (b, i) =>
      (b.onclick = () => {
        show(i);
        select(i);
      }),
  );
  show(index);
}
