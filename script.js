/* ==========================================================================
   Student Mental Health & Stress Relief Hub
   Shared Interactive Script (Pure Vanilla JavaScript)
   Privacy note: No data is collected, transmitted, or permanently stored.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    }

    toggle.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close menu when a link inside is clicked
    var links = drawer.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", closeDrawer);
    }

    // Close menu with Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        toggle.focus();
      }
    });

    // Close menu automatically when resizing back to desktop width
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Image Fallback Handler (Zero-Broken-Image Resilience)
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    var frames = document.querySelectorAll(".illustration-frame");
    for (var i = 0; i < frames.length; i++) {
      (function (frame) {
        var img = frame.querySelector("img");
        if (!img) return;
        img.addEventListener("error", function () {
          frame.classList.add("is-fallback");
        });
        if (img.complete && img.naturalWidth === 0) {
          frame.classList.add("is-fallback");
        }
      })(frames[i]);
    }
  }

  /* ------------------------------------------------------------------------
     3. Home Page — Quick Wellness Activities
     ------------------------------------------------------------------------ */
  function initHomeActivities() {
    // 3a. 60-Second Reset Timer
    var timerDisplay = document.getElementById("mini-timer-display");
    var timerHint = document.getElementById("mini-timer-hint");
    var timerStartBtn = document.getElementById("mini-timer-start");
    var timerResetBtn = document.getElementById("mini-timer-reset");

    if (timerDisplay && timerHint && timerStartBtn && timerResetBtn) {
      var remaining = 60;
      var intervalId = null;

      function getHintForSeconds(sec) {
        if (sec > 45) return "Relax your jaw and gently lower your shoulders.";
        if (sec > 30) return "Rest your eyes on something calm across the room.";
        if (sec > 15) return "Take slow, unhurried breaths in through your nose.";
        if (sec > 0) return "Notice how your body feels a little lighter.";
        return "Well done. Take a gentle stretch before returning to your study.";
      }

      function renderTimer() {
        var mins = Math.floor(remaining / 60);
        var secs = remaining % 60;
        timerDisplay.textContent =
          (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
        timerHint.textContent = getHintForSeconds(remaining);
      }

      timerStartBtn.addEventListener("click", function () {
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
          timerStartBtn.textContent = "Resume";
          return;
        }
        if (remaining <= 0) {
          remaining = 60;
        }
        timerStartBtn.textContent = "Pause";
        renderTimer();
        intervalId = window.setInterval(function () {
          remaining -= 1;
          renderTimer();
          if (remaining <= 0) {
            window.clearInterval(intervalId);
            intervalId = null;
            timerStartBtn.textContent = "Start Again";
          }
        }, 1000);
      });

      timerResetBtn.addEventListener("click", function () {
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
        remaining = 60;
        timerStartBtn.textContent = "Start 60s";
        timerDisplay.textContent = "01:00";
        timerHint.textContent = "Press start whenever you need a short, quiet reset.";
      });
    }

    // 3b. Body Ease Checklist
    var checkItems = document.querySelectorAll(".check-item");
    var checkProgress = document.getElementById("check-progress");
    if (checkItems.length > 0 && checkProgress) {
      function updateChecklistProgress() {
        var done = 0;
        for (var i = 0; i < checkItems.length; i++) {
          if (checkItems[i].getAttribute("aria-pressed") === "true") {
            done += 1;
          }
        }
        if (done === checkItems.length) {
          checkProgress.textContent =
            "All 4 resets completed. Notice how you feel right now.";
        } else {
          checkProgress.textContent =
            done + " of " + checkItems.length + " gentle resets checked.";
        }
      }

      for (var j = 0; j < checkItems.length; j++) {
        checkItems[j].addEventListener("click", function () {
          var isPressed = this.getAttribute("aria-pressed") === "true";
          this.setAttribute("aria-pressed", isPressed ? "false" : "true");
          var box = this.querySelector(".check-box");
          if (box) {
            box.textContent = isPressed ? "" : "✓";
          }
          updateChecklistProgress();
        });
      }
    }

    // 3c. Instant Calm Prompt
    var promptBox = document.getElementById("calm-prompt-box");
    var promptBtn = document.getElementById("calm-prompt-btn");
    if (promptBox && promptBtn) {
      var prompts = [
        "Place both feet flat on the floor and take one comfortable breath.",
        "Name three quiet colours you can see from where you are sitting.",
        "You do not need to finish everything today — only the next small step.",
        "Unclench your hands, drop your shoulders, and soften your gaze.",
        "Drink a small sip of water slowly and pause before looking back at your notes.",
        "Ask yourself: what is one kind thing I would tell a friend feeling this way?"
      ];
      var currentPromptIndex = 0;

      promptBtn.addEventListener("click", function () {
        var nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * prompts.length);
        } while (nextIndex === currentPromptIndex && prompts.length > 1);
        currentPromptIndex = nextIndex;

        promptBox.classList.add("is-fading");
        window.setTimeout(function () {
          promptBox.textContent = prompts[currentPromptIndex];
          promptBox.classList.remove("is-fading");
        }, 180);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Guided Breathing Page (breathe.html)
     ------------------------------------------------------------------------ */
  function initBreathingExercise() {
    var shell = document.getElementById("breathing-shell");
    if (!shell) return;

    var stageWrap = document.getElementById("breathe-stage-wrap");
    var phaseLabel = document.getElementById("breath-phase-label");
    var countdownEl = document.getElementById("breath-countdown");
    var statusText = document.getElementById("breathe-status-text");
    var startBtn = document.getElementById("breath-start-btn");
    var pauseBtn = document.getElementById("breath-pause-btn");
    var resetBtn = document.getElementById("breath-reset-btn");
    var ambientBtn = document.getElementById("ambient-toggle-btn");
    var cyclesEl = document.getElementById("breath-cycles");
    var elapsedEl = document.getElementById("breath-elapsed");
    var phaseGuideRow = document.getElementById("phase-guide-row");
    var patternBtns = document.querySelectorAll("[data-pattern]");

    var patterns = {
      calm: {
        name: "Classic Calm (4–4–4)",
        phases: [
          {
            key: "inhale",
            label: "Breathe In",
            hint: "Slowly breathe in through your nose.",
            duration: 4
          },
          {
            key: "hold",
            label: "Hold",
            hint: "Pause gently without straining.",
            duration: 4
          },
          {
            key: "exhale",
            label: "Breathe Out",
            hint: "Exhale softly through your mouth.",
            duration: 4
          }
        ]
      },
      box: {
        name: "Box Balance (4–4–4–4)",
        phases: [
          {
            key: "inhale",
            label: "Breathe In",
            hint: "Inhale steadily for four seconds.",
            duration: 4
          },
          {
            key: "hold",
            label: "Hold",
            hint: "Keep your shoulders soft and relaxed.",
            duration: 4
          },
          {
            key: "exhale",
            label: "Breathe Out",
            hint: "Let your breath flow out calmly.",
            duration: 4
          },
          {
            key: "rest",
            label: "Hold",
            hint: "Rest quietly before the next breath.",
            duration: 4
          }
        ]
      },
      unwind: {
        name: "Deep Unwind (4–7–8)",
        phases: [
          {
            key: "inhale",
            label: "Breathe In",
            hint: "Draw in a quiet, comfortable breath.",
            duration: 4
          },
          {
            key: "hold",
            label: "Hold",
            hint: "Hold gently — stop anytime if uncomfortable.",
            duration: 7
          },
          {
            key: "exhale",
            label: "Breathe Out",
            hint: "Release your breath slowly and completely.",
            duration: 8
          }
        ]
      }
    };

    var activePatternKey = "calm";
    var phaseIndex = 0;
    var secondsLeft = patterns[activePatternKey].phases[0].duration;
    var elapsedSeconds = 0;
    var completedCycles = 0;
    var isRunning = false;
    var timerId = null;

    function formatTime(totalSeconds) {
      var mins = Math.floor(totalSeconds / 60);
      var secs = totalSeconds % 60;
      return (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
    }

    function renderPhaseGuide() {
      var phases = patterns[activePatternKey].phases;
      phaseGuideRow.innerHTML = "";
      for (var i = 0; i < phases.length; i++) {
        var span = document.createElement("span");
        span.className = "phase-step";
        if (isRunning && i === phaseIndex) {
          span.className += " is-active";
        }
        span.textContent = phases[i].label + " (" + phases[i].duration + "s)";
        phaseGuideRow.appendChild(span);

        if (i < phases.length - 1) {
          var sep = document.createElement("span");
          sep.setAttribute("aria-hidden", "true");
          sep.textContent = "·";
          phaseGuideRow.appendChild(sep);
        }
      }
    }

    function applyPhaseVisual(phase) {
      shell.classList.remove("phase-inhale", "phase-hold", "phase-exhale", "phase-rest");
      shell.style.setProperty("--phase-duration", phase.duration + "s");
      // Trigger gentle visual state on the next frame for reliable CSS transitions
      window.requestAnimationFrame(function () {
        shell.classList.add("phase-" + phase.key);
      });
      phaseLabel.textContent = phase.label;
      countdownEl.textContent = String(secondsLeft);
      statusText.textContent = phase.hint;
      renderPhaseGuide();
    }

    function updateCounters() {
      cyclesEl.textContent = String(completedCycles);
      elapsedEl.textContent = formatTime(elapsedSeconds);
    }

    function tick() {
      elapsedSeconds += 1;
      secondsLeft -= 1;

      if (secondsLeft <= 0) {
        var phases = patterns[activePatternKey].phases;
        phaseIndex += 1;
        if (phaseIndex >= phases.length) {
          phaseIndex = 0;
          completedCycles += 1;
        }
        secondsLeft = phases[phaseIndex].duration;
        applyPhaseVisual(phases[phaseIndex]);
      } else {
        countdownEl.textContent = String(secondsLeft);
      }

      updateCounters();
    }

    function startBreathing() {
      if (isRunning) return;
      isRunning = true;
      startBtn.disabled = true;
      pauseBtn.disabled = false;
      var currentPhase = patterns[activePatternKey].phases[phaseIndex];
      applyPhaseVisual(currentPhase);
      timerId = window.setInterval(tick, 1000);
    }

    function pauseBreathing() {
      if (!isRunning) return;
      isRunning = false;
      window.clearInterval(timerId);
      timerId = null;
      startBtn.disabled = false;
      startBtn.textContent = "Resume";
      pauseBtn.disabled = true;
      statusText.textContent = "Paused. Take a moment and resume whenever you are ready.";
      renderPhaseGuide();
    }

    function resetBreathing() {
      isRunning = false;
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
      phaseIndex = 0;
      elapsedSeconds = 0;
      completedCycles = 0;
      secondsLeft = patterns[activePatternKey].phases[0].duration;
      shell.classList.remove("phase-inhale", "phase-hold", "phase-exhale", "phase-rest");
      phaseLabel.textContent = "Ready";
      countdownEl.textContent = String(secondsLeft);
      statusText.textContent = "Choose a gentle rhythm and press Start when you are ready.";
      startBtn.disabled = false;
      startBtn.textContent = "Start";
      pauseBtn.disabled = true;
      updateCounters();
      renderPhaseGuide();
    }

    startBtn.addEventListener("click", startBreathing);
    pauseBtn.addEventListener("click", pauseBreathing);
    resetBtn.addEventListener("click", resetBreathing);

    // Pattern selector
    for (var i = 0; i < patternBtns.length; i++) {
      patternBtns[i].addEventListener("click", function () {
        var key = this.getAttribute("data-pattern");
        if (!key || !patterns[key]) return;
        activePatternKey = key;
        for (var j = 0; j < patternBtns.length; j++) {
          patternBtns[j].setAttribute("aria-pressed", "false");
        }
        this.setAttribute("aria-pressed", "true");
        resetBreathing();
      });
    }

    // Optional calming background ambient animation toggle
    if (ambientBtn && stageWrap) {
      ambientBtn.addEventListener("click", function () {
        var isOn = this.getAttribute("aria-checked") === "true";
        var nextState = !isOn;
        this.setAttribute("aria-checked", nextState ? "true" : "false");
        stageWrap.classList.toggle("ambient-on", nextState);
      });
    }

    // Initialize defaults
    pauseBtn.disabled = true;
    countdownEl.textContent = String(secondsLeft);
    renderPhaseGuide();
    updateCounters();
  }

  /* ------------------------------------------------------------------------
     5. Toolkit Page (toolkit.html)
     ------------------------------------------------------------------------ */
  function initToolkit() {
    // 5a. Mini Task Breaker (purely in-memory)
    var taskForm = document.getElementById("task-breaker-form");
    var taskInput = document.getElementById("task-input");
    var taskOutput = document.getElementById("task-steps-output");

    if (taskForm && taskInput && taskOutput) {
      taskForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var raw = taskInput.value.trim();
        var taskName = raw.length > 0 ? raw : "your study task";

        var steps = [
          {
            title: "Step 1 · Settle & Start Small",
            body:
              "Spend just 5 minutes gathering materials for “" +
              taskName +
              "” and writing down the very first sentence or problem."
          },
          {
            title: "Step 2 · One Focused Block",
            body:
              "Work steadily for 20 minutes on one small piece of “" +
              taskName +
              "”. Leave distractions in another tab or across the room."
          },
          {
            title: "Step 3 · Pause & Review",
            body:
              "Take a 5-minute break, sip some water, and decide kindly whether to stop for now or pick the next small part."
          }
        ];

        taskOutput.innerHTML = "";
        for (var i = 0; i < steps.length; i++) {
          var li = document.createElement("li");
          li.className = "task-step-card";
          var strong = document.createElement("strong");
          strong.textContent = steps[i].title;
          var p = document.createElement("p");
          p.textContent = steps[i].body;
          li.appendChild(strong);
          li.appendChild(p);
          taskOutput.appendChild(li);
        }
        taskOutput.hidden = false;
      });
    }

    // 5b. 5-4-3-2-1 Grounding Interactive
    var groundingSteps = document.querySelectorAll(".grounding-step");
    var groundingStatus = document.getElementById("grounding-status");
    var groundingReset = document.getElementById("grounding-reset");

    if (groundingSteps.length > 0 && groundingStatus) {
      function updateGroundingStatus() {
        var count = 0;
        for (var i = 0; i < groundingSteps.length; i++) {
          if (groundingSteps[i].getAttribute("aria-pressed") === "true") {
            count += 1;
          }
        }
        if (count === 0) {
          groundingStatus.textContent =
            "Click each sense gently as you notice your surroundings.";
        } else if (count < groundingSteps.length) {
          groundingStatus.textContent =
            count + " of 5 senses noticed. Take your time — there is no rush.";
        } else {
          groundingStatus.textContent =
            "You have completed the 5-4-3-2-1 grounding check. Take one steady breath.";
        }
      }

      for (var g = 0; g < groundingSteps.length; g++) {
        groundingSteps[g].addEventListener("click", function () {
          var active = this.getAttribute("aria-pressed") === "true";
          this.setAttribute("aria-pressed", active ? "false" : "true");
          updateGroundingStatus();
        });
      }

      if (groundingReset) {
        groundingReset.addEventListener("click", function () {
          for (var r = 0; r < groundingSteps.length; r++) {
            groundingSteps[r].setAttribute("aria-pressed", "false");
          }
          updateGroundingStatus();
        });
      }
    }

    // 5c. Random Positive Affirmation Generator
    var affirmationText = document.getElementById("affirmation-text");
    var affirmationBtn = document.getElementById("new-affirmation-btn");
    var affirmationCounter = document.getElementById("affirmation-counter");

    if (affirmationText && affirmationBtn) {
      var affirmations = [
        "I am allowed to learn at my own pace.",
        "One difficult day does not define me.",
        "Progress matters more than perfection.",
        "Asking for help is a strength.",
        "My worth is not measured by a single exam score.",
        "Taking a break helps my mind return clearer and calmer.",
        "Small, steady steps still carry me forward.",
        "It is completely okay to feel unsure while learning something new.",
        "I deserve patience and kindness, especially on stressful days.",
        "I am capable of handling today one moment at a time.",
        "Rest is a meaningful part of doing good work.",
        "I can be proud of my effort, not only the final outcome.",
        "Every challenge teaches me something useful about my resilience.",
        "My feelings are valid, and I can talk about them safely.",
        "Balance helps me study better and enjoy my life more.",
        "Today, doing my honest best is more than enough."
      ];

      var lastIndex = 0;

      affirmationBtn.addEventListener("click", function () {
        var nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * affirmations.length);
        } while (nextIndex === lastIndex && affirmations.length > 1);
        lastIndex = nextIndex;

        affirmationText.classList.add("is-fading");
        window.setTimeout(function () {
          affirmationText.textContent = "“" + affirmations[nextIndex] + "”";
          if (affirmationCounter) {
            affirmationCounter.textContent =
              "Affirmation " + (nextIndex + 1) + " of " + affirmations.length;
          }
          affirmationText.classList.remove("is-fading");
        }, 200);
      });
    }

    // 5d. Daily Mood Check-in (no storage, no network)
    var moodBtns = document.querySelectorAll("[data-mood]");
    var moodResponse = document.getElementById("mood-response");

    if (moodBtns.length > 0 && moodResponse) {
      var moodMessages = {
        calm: {
          title: "It is lovely that you feel calm right now.",
          text: "Take a moment to appreciate this steady feeling. Notice what helped bring you here — enough sleep, a tidy space, or a friendly chat — so you can return to it on busier days.",
          linkHref: "#affirmations",
          linkLabel: "Read a positive affirmation"
        },
        hopeful: {
          title: "Holding on to hope is a quiet strength.",
          text: "Carry this gentle optimism into your next task. Keep your goals realistic and celebrate small milestones along the way.",
          linkHref: "#stress-management",
          linkLabel: "Plan a manageable study step"
        },
        focused: {
          title: "You are in a clear, steady headspace.",
          text: "Protect your energy by taking a brief 5-minute pause every 45 minutes or so. Caring for your focus keeps you from running out of steam later.",
          linkHref: "#balance",
          linkLabel: "Explore study-life balance"
        },
        grateful: {
          title: "Noticing good things grounds the mind.",
          text: "Even on full school days, small moments of warmth matter. Consider thanking someone who supported you recently or jotting down one line in your notebook.",
          linkHref: "#mindfulness",
          linkLabel: "Try a short reflection"
        },
        tired: {
          title: "Feeling tired is a signal, not a weakness.",
          text: "Your brain works hard every day. Sip a glass of water, step away from screens briefly, and try to keep your evening gentle so you can rest properly tonight.",
          linkHref: "breathe.html",
          linkLabel: "Take a soft breathing pause"
        },
        stressed: {
          title: "It makes sense to feel stressed when a lot is on your plate.",
          text: "Try narrowing your focus to just one small, manageable step right now. Slow breathing can help settle your body before you return to your desk.",
          linkHref: "breathe.html",
          linkLabel: "Start guided breathing"
        },
        anxious: {
          title: "Thank you for noticing how you feel.",
          text: "Worry can make everything feel louder and faster than it needs to be. Ground yourself with the 5-4-3-2-1 senses exercise, or share what is on your mind with a trusted adult or teacher.",
          linkHref: "#mindfulness",
          linkLabel: "Try 5-4-3-2-1 grounding"
        },
        overwhelmed: {
          title: "You do not have to carry everything all at once.",
          text: "Pause for a couple of minutes. Let yourself step back, take three slow breaths, and talk to a parent, teacher, or school counsellor if things feel too heavy today.",
          linkHref: "about.html#support",
          linkLabel: "See where to find support"
        }
      };

      for (var m = 0; m < moodBtns.length; m++) {
        moodBtns[m].addEventListener("click", function () {
          var key = this.getAttribute("data-mood");
          var data = moodMessages[key];
          if (!data) return;

          for (var k = 0; k < moodBtns.length; k++) {
            moodBtns[k].setAttribute("aria-pressed", "false");
          }
          this.setAttribute("aria-pressed", "true");

          moodResponse.classList.add("is-fading");
          window.setTimeout(function () {
            moodResponse.innerHTML = "";
            var h3 = document.createElement("h3");
            h3.textContent = data.title;
            var p = document.createElement("p");
            p.textContent = data.text;
            var actions = document.createElement("div");
            actions.className = "mood-response-actions";
            var link = document.createElement("a");
            link.href = data.linkHref;
            link.className = "btn btn-secondary btn-sm";
            link.textContent = data.linkLabel;
            actions.appendChild(link);
            moodResponse.appendChild(h3);
            moodResponse.appendChild(p);
            moodResponse.appendChild(actions);
            moodResponse.classList.remove("is-fading");
          }, 160);
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Boot when DOM is ready
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initImageFallbacks();
    initHomeActivities();
    initBreathingExercise();
    initToolkit();
  });
})();
