
document.addEventListener("DOMContentLoaded", () => {

  // Show only the welcome page when the website opens
  function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
      page.classList.add("hidden");
      page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);
    selectedPage.classList.remove("hidden");
    selectedPage.classList.add("active");
  }

  showPage("page-welcome");

  // Check the name
  document.getElementById("check-name").addEventListener("click", () => {
    const name = document.getElementById("wife-name").value.trim().toLowerCase();
    const error = document.getElementById("name-error");

    if (name === "yamunakamaraj") {
      error.textContent = "";
      showPage("page-hearts");

      const heartBox = document.getElementById("heart-explosion");
      heartBox.innerHTML = "❤️ 💗 💖 💕 💓 ❤️";

    } else {
      error.textContent = "Oops! Try again, my love ❤️";
    }
  });

  // Allow Enter key to check the name
  document.getElementById("wife-name").addEventListener("keydown", event => {
    if (event.key === "Enter") {
      document.getElementById("check-name").click();
    }
  });

  // All buttons that move to another page
  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.next);
    });
  });

  // Open the love letter
  document.getElementById("envelope").addEventListener("click", () => {
    document.getElementById("letter-message").classList.remove("hidden");
    document.getElementById("letter-next").classList.remove("hidden");
  });

  // YES button
  document.getElementById("yes-btn").addEventListener("click", () => {
    showPage("page-gift");

    const typedName = document.getElementById("typed-name");
    const caption = document.getElementById("cinema-caption");
    const revealButton = document.getElementById("reveal-photo-btn");
    const burst = document.getElementById("burst-hearts");

    typedName.textContent = "";
    revealButton.classList.add("hidden");
    caption.classList.remove("hidden");

    burst.innerHTML = "❤️ 💗 ❤️ 💕 💖 ❤️ 💓";

    const name = "YAMUNAKAMARAJ";
    let index = 0;

    const typing = setInterval(() => {
      typedName.textContent += name[index];
      index++;

      if (index >= name.length) {
        clearInterval(typing);

        setTimeout(() => {
          revealButton.classList.remove("hidden");
        }, 1000);
      }
    }, 180);
  });

  // NO button
  document.getElementById("no-btn").addEventListener("click", () => {
    document.getElementById("no-message").textContent =
      "Hehe! Only YES is allowed! Try again, mama ❤️";
  });

  // Reveal the special photo
  document.getElementById("reveal-photo-btn").addEventListener("click", () => {
    document.getElementById("gift-reveal").classList.remove("hidden");
    document.getElementById("cinema-reveal").classList.add("hidden");
  });

  // Theme selection
  document.querySelectorAll(".theme-dot").forEach(button => {
    button.addEventListener("click", () => {
      document.body.dataset.theme = button.dataset.theme;
    });
  });

  // Replay the surprise
  document.getElementById("replay-btn").addEventListener("click", () => {
    document.getElementById("gift-reveal").classList.add("hidden");
    document.getElementById("cinema-reveal").classList.remove("hidden");
    showPage("page-welcome");
  });

});
