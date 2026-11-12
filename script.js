const loader = document.querySelector("#loaderBg");
const replayButton = document.querySelector("#replay");
let timeoutId;

function hideLoader() {
  loader.classList.add("fade-out");
  loader.setAttribute("aria-hidden", "true");
}

function showLoader() {
  window.clearTimeout(timeoutId);
  loader.classList.remove("fade-out");
  loader.removeAttribute("aria-hidden");
  timeoutId = window.setTimeout(hideLoader, 2500);
}

// Same 2500ms delay as the JavaScript snippet shown in the tutorial.
timeoutId = window.setTimeout(hideLoader, 2500);

replayButton.addEventListener("click", showLoader);
