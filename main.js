// Light / dark theme. Follows the device until the visitor picks one.
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function currentTheme() {
  return root.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

themeToggle.hidden = false;
themeToggle.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // Storage can be blocked; the theme still changes for this visit.
  }
});

// Copy email button. Only shown where the browser supports copying.
const copyButton = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");

if (navigator.clipboard) {
  let resetTimer;
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    let message = "Copied";
    try {
      await navigator.clipboard.writeText("eldhosekroy@gmail.com");
    } catch (e) {
      message = "Couldn't copy";
    }
    copyButton.textContent = message;
    copyStatus.textContent = message;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyButton.textContent = "Copy email";
      copyStatus.textContent = "";
    }, 2000);
  });
}
