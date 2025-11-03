document.addEventListener("DOMContentLoaded", function () {
  const timelineItems = document.querySelectorAll(".fade-in");

  const triggerBottomMargin = 100;
  const triggerTopMargin = 100;

  function scanElements() {
    const windowHeight =
      window.innerHeight || document.documentElement.clientHeight;

    timelineItems.forEach((item) => {
      const rect = item.getBoundingClientRect();

      const isEnteringFromBottom =
        rect.top < windowHeight - triggerBottomMargin;

      const isStillOnScreen = rect.bottom > triggerTopMargin;

      if (isEnteringFromBottom && isStillOnScreen) {
        item.classList.add("is-visible");
      } else {
        item.classList.remove("is-visible");
      }
    });
  }

  window.addEventListener("scroll", scanElements);

  scanElements();
});
