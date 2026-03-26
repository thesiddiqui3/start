(function () {
  // ======================== DOM Elements ========================
  const pages = [
    document.getElementById("page1"),
    document.getElementById("page2"),
    document.getElementById("page3"),
  ];
  const dots = document.querySelectorAll(".page-dot");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const navBar = document.getElementById("navBar");
  const startScreenDiv = document.getElementById("startScreenFinal");
  const cakeSection = document.getElementById("cakeRealSection");
  const revealBtn = document.getElementById("revealCakeBtn");
  const flameNatural = document.getElementById("flameNatural");
  const messageBox = document.getElementById("messageBox");
  const cakeObject = document.getElementById("cakeObject");
  const wishHeadline = document.getElementById("wishHeadline");
  const buttonContainer = document.getElementById("buttonContainer");
  const confettiContainer = document.getElementById("confettiContainer");

  // ======================== Application State ========================
  let currentPage = 0;
  let cakeActive = false; // Whether cake section is revealed
  let isBlown = false; // Whether candle has been blown
  let smokeInterval = null; // Interval for continuous smoke generation
  let longSmokeTimeout = null; // Timeout to stop smoke after duration

  // ======================== Utility Functions ========================

  /**
   * Creates a single smoke particle rising from the candle
   */
  function createElegantSmokeFromTop() {
    if (!cakeActive || !isBlown) return;
    const smokeZone = document.getElementById("smokeEmitterZone");
    if (!smokeZone) return;

    const particleCount = Math.floor(Math.random() * 6) + 6;
    for (let i = 0; i < particleCount; i++) {
      const puff = document.createElement("div");
      puff.classList.add("smoke-particle");
      const horizOffset = (Math.random() - 0.5) * 42;
      puff.style.left = `calc(50% + ${horizOffset}px)`;
      puff.style.bottom = "100px";
      puff.style.position = "absolute";
      const size = Math.random() * 26 + 16;
      puff.style.width = size + "px";
      puff.style.height = size + "px";
      const duration = Math.random() * 1.5 + 1.8;
      puff.style.animation = `elegantSmokeRise ${duration}s ease-out forwards`;
      smokeZone.appendChild(puff);
      puff.addEventListener("animationend", () => puff.remove());
    }
  }

  /**
   * Starts continuous smoke generation after candle is blown
   */
  function startContinuousSmoke() {
    if (smokeInterval) clearInterval(smokeInterval);
    if (longSmokeTimeout) clearTimeout(longSmokeTimeout);

    smokeInterval = setInterval(() => {
      if (
        cakeActive &&
        isBlown &&
        flameNatural &&
        flameNatural.classList.contains("hidden")
      ) {
        createElegantSmokeFromTop();
      } else if (!isBlown || !cakeActive) {
        if (smokeInterval) clearInterval(smokeInterval);
      }
    }, 520);

    longSmokeTimeout = setTimeout(() => {
      if (smokeInterval) {
        clearInterval(smokeInterval);
        smokeInterval = null;
      }
      if (messageBox && cakeActive && isBlown) {
        messageBox.innerHTML =
          "✨ The last wisp of smoke fades into stardust… Your wish is soaring to the cosmos! ✨";
      }
    }, 28000);
  }

  /**
   * Stops all smoke generation
   */
  function stopSmoke() {
    if (smokeInterval) {
      clearInterval(smokeInterval);
      smokeInterval = null;
    }
    if (longSmokeTimeout) {
      clearTimeout(longSmokeTimeout);
      longSmokeTimeout = null;
    }
  }

  /**
   * Clears all smoke particles from the smoke container
   */
  function clearAllSmokeParticles() {
    const smokeZone = document.getElementById("smokeEmitterZone");
    if (smokeZone) {
      smokeZone.innerHTML = "";
    }
  }

  /**
   * Creates confetti burst animation
   * @param {number} count - Number of confetti pieces to create
   */
  function burstConfetti(count = 80) {
    if (!confettiContainer) return;

    const colors = [
      "#FFB347",
      "#FF8C42",
      "#FF6B4A",
      "#F4C542",
      "#E67E22",
      "#FFA559",
      "#FF7E5E",
      "#FFAA66",
    ];

    for (let i = 0; i < count; i++) {
      const conf = document.createElement("div");
      conf.classList.add("confetti");
      conf.style.width = Math.random() * 12 + 7 + "px";
      conf.style.height = Math.random() * 12 + 10 + "px";
      conf.style.left = Math.random() * window.innerWidth + "px";
      conf.style.background = colors[Math.floor(Math.random() * colors.length)];
      conf.style.top = "-20px";
      conf.style.animationDuration = Math.random() * 2.6 + 2.2 + "s";
      confettiContainer.appendChild(conf);
      conf.addEventListener("animationend", () => conf.remove());
    }
  }

  /**
   * Creates sprinkle burst effect (small colorful particles)
   * @param {number} intensity - Number of sprinkle particles
   */
  function burstSprinkles(intensity = 60) {
    for (let i = 0; i < intensity; i++) {
      const sprinkle = document.createElement("div");
      sprinkle.classList.add("sprinkle-burst");
      const randX = Math.random() * window.innerWidth;
      const randY = window.innerHeight - 80;
      sprinkle.style.left = randX + "px";
      sprinkle.style.top = randY + "px";
      const dx = (Math.random() - 0.5) * 140;
      const dy = -Math.random() * 140 - 30;
      sprinkle.style.setProperty("--dx", dx + "px");
      sprinkle.style.setProperty("--dy", dy + "px");
      sprinkle.style.setProperty(
        "--dx-end",
        dx + (Math.random() - 0.5) * 80 + "px",
      );
      sprinkle.style.setProperty("--dy-end", dy - Math.random() * 70 + "px");
      sprinkle.style.background = `hsl(${Math.random() * 40 + 20}, 85%, 65%)`;
      sprinkle.style.width = Math.random() * 10 + 4 + "px";
      sprinkle.style.height = Math.random() * 8 + 4 + "px";
      document.body.appendChild(sprinkle);
      sprinkle.addEventListener("animationend", () => sprinkle.remove());
    }
  }

  /**
   * Triggers cake shake animation
   */
  function shakeCake() {
    if (cakeObject) {
      cakeObject.classList.add("cake-shake-animation");
      setTimeout(
        () => cakeObject.classList.remove("cake-shake-animation"),
        500,
      );
    }
  }

  /**
   * Celebration handler - triggers confetti, sprinkles, and visual effects
   */
  function celebrateClick() {
    burstConfetti(100);
    burstSprinkles(85);

    if (messageBox) {
      messageBox.innerHTML =
        "🎊✨ CELEBRATION! ✨🎊 Your joy ignites the stars! Keep celebrating!";
      setTimeout(() => {
        if (messageBox && cakeActive && isBlown) {
          messageBox.innerHTML =
            "💫 Every click sparks new magic — celebrate infinitely! 💫";
        } else if (messageBox && cakeActive && !isBlown) {
          messageBox.innerHTML =
            "🎉 Celebrate the moment! Don't forget to make a wish and blow the candle! 🎉";
        }
      }, 1800);
    }

    shakeCake();
  }

  /**
   * Updates UI after candle is blown - shows celebrate button
   */
  function updateUIAfterBlow() {
    if (buttonContainer) {
      buttonContainer.innerHTML = `<button id="celebrateBtn" class="celebrate-btn-luxury">🎉 CELEBRATE! 🎉</button>`;
      const celebrateBtn = document.getElementById("celebrateBtn");
      if (celebrateBtn) {
        celebrateBtn.addEventListener("click", celebrateClick);
      }
    }
  }

  /**
   * Main blow candle handler - extinguishes flame, triggers smoke, confetti, and wish magic
   */
  function blowCandle() {
    if (!cakeActive) return;

    if (isBlown) {
      if (messageBox) {
        messageBox.innerHTML =
          "🕯️✨ The candle already rests — but you can still celebrate! ✨🕯️";
      }
      return;
    }

    // Mark as blown and hide flame
    isBlown = true;
    if (flameNatural) flameNatural.classList.add("hidden");
    if (wishHeadline) wishHeadline.classList.add("hidden-wish");

    // Create initial smoke burst
    for (let i = 0; i < 22; i++) {
      setTimeout(() => createElegantSmokeFromTop(), i * 40);
    }

    // Start continuous smoke animation
    startContinuousSmoke();

    // Celebration effects
    burstConfetti(150);
    shakeCake();

    // Update message
    if (messageBox) {
      messageBox.innerHTML =
        "🎉✨ MAGNIFICENT! You blew the candle! Watch ethereal smoke rise — your wish is dancing among the stars! ✨🎉";
    }

    // Secondary confetti burst after delay
    setTimeout(() => burstConfetti(90), 600);

    // Update UI with celebrate button
    updateUIAfterBlow();
  }

  /**
   * Resets cake state when returning to page 3
   */
  function resetCakeState() {
    if (cakeActive) {
      // Only reset if we're re-entering and the cake exists
      if (flameNatural && !isBlown) {
        // Keep flame visible if not blown
        flameNatural.classList.remove("hidden");
      }
      if (wishHeadline && !isBlown) {
        wishHeadline.classList.remove("hidden-wish");
      } else if (wishHeadline && isBlown) {
        wishHeadline.classList.add("hidden-wish");
      }
    }
  }

  // ======================== Page Navigation ========================

  /**
   * Updates page view based on current page index
   */
  function updatePageView() {
    // Update page visibility
    pages.forEach((p, idx) => {
      if (idx === currentPage) {
        p.classList.add("active-page");
      } else {
        p.classList.remove("active-page");
      }
    });

    // Update dots
    dots.forEach((dot, i) => {
      if (i === currentPage) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });

    // Handle page 3 special behavior
    if (currentPage === 2) {
      navBar.style.display = "none";

      if (!cakeActive) {
        startScreenDiv.style.display = "block";
        cakeSection.style.display = "none";
      } else {
        startScreenDiv.style.display = "none";
        cakeSection.style.display = "block";

        // Sync UI with current blow state
        if (isBlown && flameNatural) {
          flameNatural.classList.add("hidden");
        } else if (flameNatural && !isBlown) {
          flameNatural.classList.remove("hidden");
        }

        if (wishHeadline) {
          if (isBlown) {
            wishHeadline.classList.add("hidden-wish");
          } else {
            wishHeadline.classList.remove("hidden-wish");
          }
        }
      }
    } else {
      navBar.style.display = "flex";

      // Clean up cake state when leaving page 3
      if (currentPage !== 2 && cakeActive) {
        cakeActive = false;
        isBlown = false;
        stopSmoke();
        clearAllSmokeParticles();
      }
    }
  }

  /**
   * Navigates to a specific page
   * @param {number} idx - Target page index (0-based)
   */
  function goToPage(idx) {
    if (idx < 0) idx = 0;
    if (idx >= pages.length) idx = pages.length - 1;
    if (currentPage === idx) return;

    currentPage = idx;

    // Reset cake state if leaving page 3
    if (currentPage !== 2 && cakeActive) {
      cakeActive = false;
      isBlown = false;
      stopSmoke();
      clearAllSmokeParticles();
    }

    updatePageView();
    burstConfetti(20);
  }

  // ======================== Event Listeners ========================

  /**
   * Reveal cake button handler
   */
  if (revealBtn) {
    revealBtn.addEventListener("click", () => {
      startScreenDiv.style.display = "none";
      cakeSection.style.display = "block";
      cakeActive = true;
      isBlown = false;

      // Reset flame visibility
      if (flameNatural) flameNatural.classList.remove("hidden");
      if (wishHeadline) wishHeadline.classList.remove("hidden-wish");
      if (messageBox) messageBox.innerHTML = "";

      // Celebration effects on reveal
      burstConfetti(100);
      shakeCake();

      // Stop any existing smoke
      stopSmoke();
      clearAllSmokeParticles();

      // Create blow button
      if (buttonContainer) {
        buttonContainer.innerHTML = `<button id="blowCandleBtn" class="blow-btn-luxury">💨 BLOW THE CANDLE 💨</button>`;
        const blowBtnNew = document.getElementById("blowCandleBtn");
        if (blowBtnNew) blowBtnNew.addEventListener("click", blowCandle);
      }

      // Add click listener to flame as alternative blow method
      if (flameNatural) {
        flameNatural.addEventListener("click", blowCandle);
      }
    });
  }

  /**
   * Navigation button handlers
   */
  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
  }

  /**
   * Dot navigation handlers
   */
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goToPage(i));
  });

  // ======================== Initialization ========================

  /**
   * Initialize the application
   */
  function init() {
    updatePageView();
    burstConfetti(45);

    // Add window resize handler for responsive confetti (optional)
    window.addEventListener("resize", () => {
      // No action needed, confetti adapts naturally
    });
  }

  // Start the application
  init();

  // Export public methods for debugging (optional, not required for production)
  if (typeof window !== "undefined") {
    window.EtherealWish = {
      blowCandle,
      celebrateClick,
      resetCakeState,
      burstConfetti,
    };
  }
})();
