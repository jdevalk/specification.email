// Checklist progress. Everything here is optional: without this script the page
// is still a complete list with working checkboxes.
//
// Checked topics are saved in localStorage under "checklist", as an array of
// topic slugs. Nothing is sent anywhere. If you change what is stored,
// update src/pages/privacy/index.astro too.
(function () {
  const STORAGE_KEY = "checklist";
  const tools = document.querySelector("[data-checklist-tools]");
  if (!tools) return;

  const find = (name) => tools.querySelector(`[data-checklist-${name}]`);
  const summary = find("summary");
  const bar = find("bar");
  const status = find("status");
  const hideChecked = find("hide-checked");
  const message = find("message");
  const manual = find("manual");
  const manualText = manual.querySelector("textarea");
  const savedNote = find("saved");
  const unsavedNote = find("unsaved");
  const empty = document.querySelector("[data-checklist-empty]");
  const groups = [...document.querySelectorAll(".check-group")];
  const items = [...document.querySelectorAll(".check-item")].map((element) => {
    const box = element.querySelector("input");
    const link = element.querySelector("a");
    return {
      element,
      box,
      id: box.dataset.topic,
      status: box.dataset.status,
      title: link.textContent.trim(),
      url: new URL(
        link.getAttribute("href"),
        document.querySelector('link[rel="canonical"]').href,
      ).href,
      summary: element.querySelector("[data-summary]").textContent.trim(),
    };
  });

  // null means storage is blocked. An unreadable value counts as nothing saved.
  function load() {
    let raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
    try {
      const value = JSON.parse(raw);
      return new Set(Array.isArray(value) ? value : []);
    } catch {
      return new Set();
    }
  }

  function showStorage(works) {
    savedNote.hidden = !works;
    unsavedNote.hidden = works;
  }

  function save() {
    const ids = items.filter((item) => item.box.checked).map((item) => item.id);
    try {
      if (ids.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
      else localStorage.removeItem(STORAGE_KEY);
      showStorage(true);
    } catch {
      showStorage(false);
    }
  }

  function restore() {
    const saved = load();
    showStorage(saved !== null);
    if (saved) for (const item of items) item.box.checked = saved.has(item.id);
  }

  const inScope = () =>
    items.filter((item) => !status.value || item.status === status.value);

  function render() {
    const scope = inScope();
    const checked = scope.filter((item) => item.box.checked).length;
    const kind = status.value ? `${status.value} ` : "";
    for (const item of items) {
      item.element.hidden =
        !scope.includes(item) || (hideChecked.checked && item.box.checked);
    }
    for (const group of groups) {
      group.hidden = !group.querySelector(".check-item:not([hidden])");
      const jump = document.querySelector(`.checklist-jumps a[href="#${group.id}"]`);
      if (jump) jump.hidden = group.hidden;
    }
    empty.hidden = groups.some((group) => !group.hidden);
    summary.textContent =
      `${checked} of ${scope.length} ${kind}topics checked` +
      (hideChecked.checked && checked ? `, ${checked} hidden` : "");
    bar.max = scope.length;
    bar.value = checked;
  }

  // Same format and escaping as src/pages/checklist.md.ts.
  function escapeTitle(text) {
    return text.replace(/[\\[\]<>]/g, "\\$&");
  }

  function escapeProse(text) {
    return text.replace(/[<>]/g, "\\$&");
  }

  function openAsMarkdown() {
    const lines = ["# The Email Specification — open items", ""];
    for (const group of groups) {
      const open = inScope().filter(
        (item) => !item.box.checked && group.contains(item.element),
      );
      if (!open.length) continue;
      lines.push(`## ${group.querySelector("h2").textContent.trim()}`, "");
      for (const item of open) {
        const label = item.status.charAt(0).toUpperCase() + item.status.slice(1);
        lines.push(
          `- [ ] [${escapeTitle(item.title)}](${item.url}) — ${label}`,
          `  ${escapeProse(item.summary)}`,
        );
      }
      lines.push("");
    }
    return lines.length === 2 ? "" : lines.join("\n");
  }

  // Clear first, so repeating an action is announced again.
  function announce(text) {
    message.textContent = "";
    setTimeout(() => (message.textContent = text), 50);
  }

  for (const [index, item] of items.entries()) {
    item.box.addEventListener("change", () => {
      save();
      render();
      if (!item.element.hidden) return;
      // The topic just hid itself, so keep focus in the list.
      const visible = (other) => !other.element.hidden;
      const next =
        items.slice(index + 1).find(visible) ?? items.slice(0, index).findLast(visible);
      (next?.box ?? hideChecked).focus();
    });
  }
  status.addEventListener("change", render);
  hideChecked.addEventListener("change", render);

  find("copy").addEventListener("click", async () => {
    const text = openAsMarkdown();
    manual.hidden = true;
    if (!text) return announce("Every topic shown here is checked. Nothing to copy.");
    try {
      await navigator.clipboard.writeText(text);
      announce("Copied as Markdown.");
    } catch {
      manual.hidden = false;
      manualText.value = text;
      manualText.focus();
      manualText.select();
    }
  });

  find("clear").addEventListener("click", () => {
    const checked = items.filter((item) => item.box.checked);
    if (!checked.length) return announce("No topics are checked.");
    const label = checked.length === 1 ? "1 topic" : `${checked.length} topics`;
    if (!confirm(`Uncheck ${label} and delete the saved progress in this browser?`)) return;
    for (const item of checked) item.box.checked = false;
    save();
    render();
    announce("All topics unchecked.");
  });

  // Follow changes made in another tab.
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    restore();
    render();
  });

  restore();
  render();
  tools.hidden = false;
})();
