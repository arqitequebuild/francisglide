(() => {
  "use strict";

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xgayqeyw";
  const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@FrancisGlide";

  /* -------------------------------------------------------------------------
     Header Scroll State & Mobile Navigation Drawer
     ------------------------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (header) {
    const updateHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  if (menuToggle && mobileNav) {
    const setMenuOpen = (isOpen) => {
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileNav.hidden = !isOpen;
    };

    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    const desktopMedia = window.matchMedia("(min-width: 768px)");
    const handleResize = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    if (typeof desktopMedia.addEventListener === "function") {
      desktopMedia.addEventListener("change", handleResize);
    }
  }

  /* -------------------------------------------------------------------------
     Click-to-Load YouTube Archive Facade (No Autoplay on Arrival)
     ------------------------------------------------------------------------- */
  const videoFacade = document.getElementById("video-facade");
  const videoPoster = document.getElementById("video-poster");
  const videoPlayBtn = document.getElementById("video-play-btn");

  if (videoPoster && videoFacade) {
    const fallbackChain = ["hqdefault.jpg", "sddefault.jpg"];
    let fallbackIndex = 0;

    videoPoster.addEventListener("error", () => {
      const videoId = videoFacade.dataset.videoId;
      if (videoId && fallbackIndex < fallbackChain.length) {
        videoPoster.src = `https://i.ytimg.com/vi/${videoId}/${fallbackChain[fallbackIndex]}`;
        fallbackIndex += 1;
      } else {
        videoFacade.classList.add("is-poster-error");
      }
    });
  }

  if (videoPlayBtn && videoFacade) {
    videoPlayBtn.addEventListener("click", () => {
      const videoId = videoFacade.dataset.videoId;
      const start = Number.parseInt(videoFacade.dataset.start || "0", 10);
      if (!videoId) return;

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?start=${start}&autoplay=1&rel=0`;
      iframe.title = "FRANCISGLIDE — 23-Mile Hands-Free Suzuki RFI 150 Archive Run";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";

      videoFacade.replaceChildren(iframe);
      iframe.focus();
    });
  }

  /* -------------------------------------------------------------------------
     Sponsor & Media Dispatch Form (Formspree JSON Fetch)
     ------------------------------------------------------------------------- */
  const form = document.getElementById("dispatch-form");
  const submitBtn = document.getElementById("dispatch-submit");
  const statusEl = document.getElementById("dispatch-status");

  if (form && submitBtn && statusEl) {
    const nameInput = document.getElementById("dispatch-name");
    const emailInput = document.getElementById("dispatch-email");
    const orgInput = document.getElementById("dispatch-org");
    const typeInput = document.getElementById("dispatch-type");
    const messageInput = document.getElementById("dispatch-message");
    const gotchaInput = document.getElementById("dispatch-gotcha");

    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorMessage = document.getElementById("error-message");

    const submitText = submitBtn.querySelector(".submit-text");
    const submitArrow = submitBtn.querySelector(".submit-arrow");

    const setFieldError = (input, errorEl, message) => {
      if (!input || !errorEl) return;
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", message ? "true" : "false");
    };

    const clearAllErrors = () => {
      setFieldError(nameInput, errorName, "");
      setFieldError(emailInput, errorEmail, "");
      setFieldError(messageInput, errorMessage, "");
    };

    const showStatus = (kind, htmlContent) => {
      statusEl.hidden = false;
      statusEl.className = `dispatch-status is-${kind}`;
      statusEl.innerHTML = htmlContent;
    };

    const hideStatus = () => {
      statusEl.hidden = true;
      statusEl.className = "dispatch-status";
      statusEl.textContent = "";
    };

    const setSubmitting = (isSubmitting) => {
      submitBtn.disabled = isSubmitting;
      submitBtn.setAttribute("aria-busy", String(isSubmitting));
      if (submitText) {
        submitText.textContent = isSubmitting ? "Transmitting..." : "Send Dispatch";
      }
      if (submitArrow) {
        submitArrow.style.visibility = isSubmitting ? "hidden" : "visible";
      }
    };

    const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    const validateForm = () => {
      clearAllErrors();
      let firstInvalid = null;

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const messageVal = messageInput ? messageInput.value.trim() : "";

      if (!nameVal) {
        setFieldError(nameInput, errorName, "Enter your name.");
        firstInvalid = firstInvalid || nameInput;
      }

      if (!emailVal) {
        setFieldError(emailInput, errorEmail, "Enter a valid reply email.");
        firstInvalid = firstInvalid || emailInput;
      } else if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, errorEmail, "Email format appears invalid.");
        firstInvalid = firstInvalid || emailInput;
      }

      if (!messageVal) {
        setFieldError(messageInput, errorMessage, "Include a brief message describing your inquiry.");
        firstInvalid = firstInvalid || messageInput;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return false;
      }

      return true;
    };

    [
      [nameInput, errorName],
      [emailInput, errorEmail],
      [messageInput, errorMessage],
    ].forEach(([input, errorEl]) => {
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          setFieldError(input, errorEl, "");
        }
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      hideStatus();

      // Silently ignore automated submissions that fill the honeypot field
      if (gotchaInput && gotchaInput.value.trim() !== "") {
        showStatus("success", "Dispatch received. Thank you for reaching out.");
        form.reset();
        return;
      }

      if (!validateForm()) return;

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        organization: orgInput ? orgInput.value.trim() : "",
        inquiry_type: typeInput ? typeInput.value : "",
        message: messageInput.value.trim(),
        source: "francisglide-landing",
        _gotcha: "",
      };

      setSubmitting(true);

      try {
        const response = await fetch(form.getAttribute("action") || FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }

        if (response.ok) {
          form.reset();
          clearAllErrors();
          showStatus(
            "success",
            "Dispatch logged successfully. Expect a reply at the email address provided. No further action is required."
          );
        } else {
          const detail =
            data && Array.isArray(data.errors) && data.errors.length > 0
              ? data.errors.map((err) => err.message).join(" ")
              : "Submission could not be completed at this moment.";
          showStatus(
            "error",
            `Dispatch error: ${escapeHtml(detail)} Try again or contact via <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer">youtube.com/@FrancisGlide</a>.`
          );
        }
      } catch {
        showStatus(
          "error",
          `Network or firewall interruption blocked this dispatch. Reach FRANCISGLIDE directly at <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer">youtube.com/@FrancisGlide</a>.`
        );
      } finally {
        setSubmitting(false);
      }
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  }

  /* -------------------------------------------------------------------------
     Current Year in Footer
     ------------------------------------------------------------------------- */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear >= 2026) {
      yearEl.textContent = String(currentYear);
    }
  }
})();
