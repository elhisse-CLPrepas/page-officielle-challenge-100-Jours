const targetDate = new Date("2026-06-01T12:00:00+01:00");

function formatNumber(value) {
  return String(value).padStart(2, "0");
}

function setCountdownValues(values) {
  Object.entries(values).forEach(([key, value]) => {
    document.querySelectorAll(`[data-countdown="${key}"]`).forEach((node) => {
      node.textContent = value;
    });
  });
}

function setCountdownMessage(text) {
  document.querySelectorAll("[data-countdown-message]").forEach((node) => {
    node.textContent = text;
  });
}

function updateCountdown() {
  const diff = targetDate.getTime() - Date.now();

  if (diff <= 0) {
    setCountdownValues({
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00"
    });
    setCountdownMessage("La cloture des inscriptions est atteinte. La seance de lancement est prevue a 19:00 GMT+1.");
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setCountdownValues({
    days: formatNumber(days),
    hours: formatNumber(hours),
    minutes: formatNumber(minutes),
    seconds: formatNumber(seconds)
  });
  setCountdownMessage("La liste des candidats sera declaree bientot.");
}

updateCountdown();
setInterval(updateCountdown, 1000);
