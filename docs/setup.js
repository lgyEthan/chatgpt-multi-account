const links = [...document.querySelectorAll(".platforms [data-guide]")];
const guides = [...document.querySelectorAll(".guide")];

function selectGuide(id) {
  const selectedId = guides.some(guide => guide.id === id) ? id : "safari";

  for (const guide of guides) {
    guide.hidden = guide.id !== selectedId;
  }

  for (const link of links) {
    if (link.dataset.guide === selectedId) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function selectGuideFromHash() {
  selectGuide(location.hash.slice(1));
}

for (const link of links) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (link.hash !== location.hash) {
      history.pushState(null, "", link.hash);
    }
    selectGuide(link.dataset.guide);
  });
}

window.addEventListener("hashchange", selectGuideFromHash);
selectGuideFromHash();

const copyButton = document.querySelector("[data-copy]");
const appName = document.getElementById(copyButton.dataset.copy);
const copyStatus = document.querySelector(".copy-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(appName.textContent);
    copyStatus.textContent = copyButton.dataset.success;
  } catch {
    // The name remains selectable on file:// and when clipboard access is denied.
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(appName);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = copyButton.dataset.fallback;
  }
});
