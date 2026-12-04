const links = [...document.querySelectorAll(".platforms [data-guide]")];
const guides = [...document.querySelectorAll(".guide")];

function selectGuide(id) {
  const selectedId = guides.some(guide => guide.id === id) ? id : "chrome";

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
  const id = location.hash.slice(1);
  selectGuide(id);
  if (id === "safari") {
    document.getElementById("safari").open = true;
  }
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
