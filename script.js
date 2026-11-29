/* =========================================================
   Сленг vs Литературный русский — логика
   ========================================================= */

(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------------------------------------------
     Фон: парящие русские буквы
     ------------------------------------------------------- */

  const ALPHABET = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
  const lettersWrap = $("#letters");
  const letterCount = window.innerWidth < 720 ? 16 : 28;

  for (let i = 0; i < letterCount; i += 1) {
    const ch = document.createElement("span");
    ch.textContent = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    ch.style.left = `${Math.random() * 112 - 6}%`;
    ch.style.top = `${Math.random() * 112 - 6}%`;
    ch.style.fontSize = `${Math.random() * 90 + 30}px`;
    ch.style.opacity = (Math.random() * 0.07 + 0.04).toFixed(3);
    ch.style.animationDuration = `${Math.random() * 16 + 18}s`;
    ch.style.animationDelay = `${-Math.random() * 24}s`;
    if (Math.random() < 0.22) ch.classList.add("accent");
    lettersWrap.appendChild(ch);
  }

  /* -------------------------------------------------------
     Конфетти на canvas
     ------------------------------------------------------- */

  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  const CONFETTI_COLORS = ["#22d3ee", "#8b5cf6", "#f472b6", "#a3e635", "#fbbf24", "#ffffff"];
  let particles = [];
  let confettiRunning = false;
  let dpr = 1;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function burst(x, y, count = 80) {
    if (reduceMotion) return;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 3;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: Math.random() * 7 + 4,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }

    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(tick);
    }
  }

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.vy += 0.18;
      p.vx *= 0.985;
      p.vy *= 0.992;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 0.008;

      if (p.life <= 0 || p.y > window.innerHeight + 40) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }

    if (particles.length > 0) {
      requestAnimationFrame(tick);
    } else {
      confettiRunning = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* -------------------------------------------------------
     Словарь сленга
     ------------------------------------------------------- */

  const WORDS = [
    {
      w: "Агриться",
      syn: "злиться · раздражаться",
      ex: "«Хватит агриться по пустякам» → «Хватит раздражаться из-за мелочей»."
    },
    {
      w: "Вайб",
      syn: "атмосфера · настроение",
      ex: "«У этой песни особый вайб» → «У этой песни особое настроение»."
    },
    {
      w: "Рофлить",
      syn: "подтрунивать · иронизировать",
      ex: "«Мы рофлили над его историей» → «Мы с иронией подшучивали над его историей»."
    },
    {
      w: "Имба",
      syn: "бесподобно · шедевр",
      ex: "«Новый фильм — просто имба» → «Новый фильм — настоящий шедевр»."
    },
    {
      w: "Краш",
      syn: "симпатия · предмет обожания",
      ex: "«Он мой краш с седьмого класса» → «Он вызывает мою симпатию с седьмого класса»."
    },
    {
      w: "Токсик",
      syn: "язвительный · желчный",
      ex: "«Не будь токсиком в чате» → «Не будь язвительным в переписке»."
    },
    {
      w: "Флексить",
      syn: "хвастаться · кичиться",
      ex: "«Хватит флексить новыми кроссовками» → «Хватит хвастаться новыми кроссовками»."
    },
    {
      w: "Душнить",
      syn: "занудствовать · придираться",
      ex: "«Не душни из-за каждой ошибки» → «Не придирайся к каждой ошибке»."
    },
    {
      w: "Чиллить",
      syn: "отдыхать · расслабляться",
      ex: "«После школы мы чиллим во дворе» → «После школы мы отдыхаем во дворе»."
    },
    {
      w: "Пруфы",
      syn: "доказательства · факты",
      ex: "«Где пруфы твоих слов?» → «Где доказательства твоих слов?»."
    }
  ];

  const dictGrid = $("#dictGrid");
  const flipCountEl = $("#flipCount");

  dictGrid.innerHTML = WORDS.map(
    (item, i) => `
      <button class="flip-card reveal" type="button" style="--d:${i}"
              aria-pressed="false" aria-label="${item.w}: показать литературные синонимы">
        <span class="flip-inner">
          <span class="face front">
            <span class="word">${item.w}</span>
            <span class="tap">нажми</span>
          </span>
          <span class="face back">
            <span class="syn">${item.syn}</span>
            <span class="ex">${item.ex}</span>
          </span>
        </span>
      </button>
    `
  ).join("");

  function updateFlipCount() {
    const opened = dictGrid.querySelectorAll(".flip-card.flipped").length;
    flipCountEl.textContent = `открыто ${opened} / ${WORDS.length}`;
  }

  dictGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".flip-card");
    if (!card) return;

    card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", String(card.classList.contains("flipped")));
    updateFlipCount();
  });

  updateFlipCount();

  /* -------------------------------------------------------
     Переводчик диалогов
     ------------------------------------------------------- */

  const dialoguesEl = $("#dialogues");
  const translateBtn = $("#translateBtn");
  const translateLabel = $("#translateLabel");

  const LABEL_SLANG = "Перевести на литературный русский";
  const LABEL_LITERARY = "Вернуть сленг";

  function setTranslated(on) {
    dialoguesEl.classList.toggle("translated", on);
    translateBtn.setAttribute("aria-pressed", String(on));
    translateLabel.textContent = on ? LABEL_LITERARY : LABEL_SLANG;
  }

  function resetDialogues() {
    setTranslated(false);
  }

  translateBtn.addEventListener("click", () => {
    setTranslated(!dialoguesEl.classList.contains("translated"));
  });

/* -------------------------------------------------------
     Квест «Спаси Артемия» — живая сценка и Web Audio
     ------------------------------------------------------- */

  const SCENES = [
    {
      situation: "Артемий выходит к доске и от волнения сбивается.",
      line: 'Я начал <span class="hot">агриться</span>, когда проект не запустился…',
      options: [
        {
          text: "Я разозлился, когда проект не запустился, но быстро взял себя в руки.",
          points: 20,
          type: "best",
          reaction: "Отлично! Вот это уже литературный русский."
        },
        {
          text: "Я расстроился из-за неудачи, но не перестал работать.",
          points: 10,
          type: "ok",
          reaction: "Верно по смыслу, но можно сказать ещё точнее."
        },
        {
          text: "Ну я психанул, с кем не бывает.",
          points: 0,
          type: "bad",
          reaction: "Артемий, на защите так не говорят."
        }
      ]
    },
    {
      situation: "Наталья Леонидовна просит подтвердить выводы исследования.",
      line: 'У меня есть <span class="hot">пруфы</span>, что гипотеза верна…',
      options: [
        {
          text: "У меня есть доказательства, что гипотеза верна.",
          points: 20,
          type: "best",
          reaction: "Вот это по-русски. Продолжайте."
        },
        {
          text: "Я могу подтвердить выводы фактами из исследования.",
          points: 10,
          type: "ok",
          reaction: "Приемлемо, но лучше сказать «доказательства»."
        },
        {
          text: "Пруфы будут потом, честно.",
          points: 0,
          type: "bad",
          reaction: "Без доказательств защита не считается."
        }
      ]
    },
    {
      situation: "Артемий боится показаться занудным, но детали важны.",
      line: 'Не хочу <span class="hot">душнить</span>, но в презентации важна каждая деталь…',
      options: [
        {
          text: "Не хочу казаться занудным, но в презентации важна каждая деталь.",
          points: 20,
          type: "best",
          reaction: "Прекрасный литературный оборот!"
        },
        {
          text: "Извините, если повторяюсь, но детали действительно важны.",
          points: 10,
          type: "ok",
          reaction: "Вежливо, но можно выразиться точнее."
        },
        {
          text: "Не хочу душнить, но это правда.",
          points: 0,
          type: "bad",
          reaction: "«Душнить» — не научный термин."
        }
      ]
    },
    {
      situation: "Артемий хочет похвалить свой проект — и снова сленг.",
      line: 'Не хочу <span class="hot">флексить</span>, но мой проект получился сильным…',
      options: [
        {
          text: "Я не хочу хвастаться, но мой проект получился сильным.",
          points: 20,
          type: "best",
          reaction: "Скромно и грамотно — именно так хвалят работу."
        },
        {
          text: "Я не стремлюсь к похвале, но результатом доволен.",
          points: 10,
          type: "ok",
          reaction: "Хорошо, но чуть больше уверенности."
        },
        {
          text: "Ну я флекшу, а что?",
          points: 0,
          type: "bad",
          reaction: "«Флексить» на защите — плохая идея."
        }
      ]
    },
    {
      situation: "Финальный слайд — и в речи снова проскакивает сленг.",
      line: 'У проекта такой <span class="hot">вайб</span>, что жюри точно оценит…',
      options: [
        {
          text: "У проекта особая атмосфера, которая увлекает слушателя.",
          points: 20,
          type: "best",
          reaction: "Браво! Вот теперь я вижу пятёрку."
        },
        {
          text: "Проект получился живым и вдохновляющим.",
          points: 10,
          type: "ok",
          reaction: "Неплохо, но «атмосфера» звучит точнее."
        },
        {
          text: "Вайб — это главное, остальное неважно.",
          points: 0,
          type: "bad",
          reaction: "«Вайб» — не аргумент для жюри."
        }
      ]
    }
  ];

  // правильный ответ не должен всегда стоять первым
  const BEST_POSITION = [1, 2, 0, 1, 2];
  SCENES.forEach((scene, i) => {
    const best = scene.options.find((option) => option.type === "best");
    const rest = scene.options.filter((option) => option !== best);
    const arranged = rest.slice();
    arranged.splice(BEST_POSITION[i], 0, best);
    scene.options = arranged;
  });

  const QUEST_TOTAL = SCENES.length;

  const classroomStage = $("#classroomStage");
  const teacherPoses = $$(".teacher-pose");
  const boardArt = $("#boardArt");
  const boardPoses = $$(".art-pose", boardArt);
  const artSeated = $("#artSeated");
  const artWalker = $("#artWalker");
  const pupilsEl = $("#pupils");
  const chalkLetters = $$(".chalk-letter");
  const chalkUnderline = $(".chalk-underline");
  const hintFlash = $("#hintFlash");
  const teacherBubble = $("#teacherBubble");
  const teacherBubbleText = $("#teacherBubbleText");
  const questCard = $("#questCard");
  const questStep = $("#questStep");
  const chanceValue = $("#chanceValue");
  const chanceFill = $("#chanceFill");
  const chanceTrack = $("#chanceTrack");
  const questSituation = $("#questSituation");
  const artemiyLine = $("#artemiyLine");
  const questOptions = $("#questOptions");
  const questBody = $("#questBody");
  const questResult = $("#questResult");
  const resultPercent = $("#resultPercent");
  const resultTitle = $("#resultTitle");
  const resultText = $("#resultText");
  const questRetry = $("#questRetry");
  const replaySceneBtn = $("#replayScene");
  const skipSceneBtn = $("#skipScene");
  const soundToggleBtn = $("#soundToggle");

  const INTRO_CALL = "Ну так, Артемий, выходи к доске, ответь-ка мне...";
  const INTRO_MISTAKE = "Эх, Артемий, ты неправильно написал! Давайте-ка, ребята, поможем Артемию!";
  const INTRO_HINT = "Ребята, подскажите Артемию, как сказать по-русски!";
  const QUEST_PROMPT = "Кто поможет Артемию ответить по-русски?";

  const WALK_START = { x: 99, y: 213, scale: 0.48 };
  const WALK_END = { x: 596, y: 34, scale: 0.55 };

  let sceneState = "idle"; // idle | intro | quest | result
  let sceneTimers = [];
  let sceneEnterTimeout = null;
  let stepTimer = null;
  let questNextTimer = null;
  let questIndex = 0;
  let chance = 0;
  let questAnswered = false;

  /* ---------- звук ---------- */

  let audioCtx = null;
  let soundOn = true;

  function audio() {
    if (!soundOn) return null;
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      try {
        audioCtx = new AudioCtor();
      } catch (err) {
        return null;
      }
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, duration, opts = {}) {
    const ctx = audio();
    if (!ctx) return;
    const type = opts.type || "sine";
    const peak = opts.gain || 0.05;
    const when = opts.when || 0;
    const t0 = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (opts.slideTo) {
      osc.frequency.exponentialRampToValueAtTime(opts.slideTo, t0 + duration);
    }
    gainNode.gain.setValueAtTime(0.0001, t0);
    gainNode.gain.exponentialRampToValueAtTime(peak, t0 + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.04);
  }

  function noiseBurst(duration, frequency, q, volume, type = "bandpass") {
    const ctx = audio();
    if (!ctx) return;
    const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gainNode = ctx.createGain();
    const t0 = ctx.currentTime;
    gainNode.gain.setValueAtTime(0.0001, t0);
    gainNode.gain.exponentialRampToValueAtTime(volume, t0 + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    source.start(t0);
    source.stop(t0 + duration + 0.03);
  }

  function playChair() {
    noiseBurst(0.5, 1350, 1.6, 0.075);
    tone(150, 0.35, { type: "sawtooth", gain: 0.035, slideTo: 90 });
  }

  function playStep() {
    tone(95, 0.09, { type: "triangle", gain: 0.045, slideTo: 70 });
    noiseBurst(0.07, 500, 1, 0.025, "lowpass");
  }

  function playChalk() {
    noiseBurst(0.07, 4200, 0.8, 0.032, "highpass");
    window.setTimeout(() => noiseBurst(0.06, 3400, 0.9, 0.025, "highpass"), 55);
  }

  function playDing() {
    tone(1046, 0.55, { gain: 0.06 });
    tone(1568, 0.5, { gain: 0.035, when: 0.05 });
  }

  function playCorrect() {
    tone(523, 0.28, { gain: 0.05 });
    tone(659, 0.3, { gain: 0.05, when: 0.09 });
    tone(784, 0.4, { gain: 0.05, when: 0.18 });
  }

  function playSoft() {
    tone(660, 0.2, { gain: 0.04 });
    tone(880, 0.25, { gain: 0.028, when: 0.08 });
  }

  function playWrong() {
    tone(180, 0.32, { type: "sawtooth", gain: 0.045, slideTo: 110 });
    noiseBurst(0.18, 300, 0.8, 0.03, "lowpass");
  }

  function playFinal() {
    [523, 659, 784, 1046].forEach((freq, i) => {
      tone(freq, 0.42, { gain: 0.05, when: i * 0.12 });
    });
  }

  function setSound(on) {
    soundOn = on;
    soundToggleBtn.setAttribute("aria-pressed", String(on));
    soundToggleBtn.textContent = on ? "🔊 Звук" : "🔇 Без звука";
    if (on) {
      audio();
      tone(880, 0.08, { gain: 0.03 });
    }
  }

  soundToggleBtn.addEventListener("click", () => setSound(!soundOn));
  document.addEventListener("pointerdown", () => audio(), { once: true, passive: true });
  document.addEventListener("keydown", () => audio(), { once: true });

  /* ---------- таймеры ---------- */

  function addSceneTimeout(fn, ms) {
    const id = window.setTimeout(() => {
      sceneTimers = sceneTimers.filter((item) => item !== id);
      fn();
    }, ms);
    sceneTimers.push(id);
    return id;
  }

  function clearSceneTimers() {
    sceneTimers.forEach((id) => window.clearTimeout(id));
    sceneTimers = [];
    if (stepTimer) {
      window.clearInterval(stepTimer);
      stepTimer = null;
    }
  }

  function clearQuestTimer() {
    if (questNextTimer) {
      window.clearTimeout(questNextTimer);
      questNextTimer = null;
    }
  }

  /* ---------- состояния сцены ---------- */

  function setTeacherPose(pose) {
    teacherPoses.forEach((node) => {
      node.classList.toggle("is-active", node.dataset.pose === pose);
    });
  }

  function setBoardPose(pose) {
    boardPoses.forEach((node) => {
      node.classList.toggle("is-active", node.dataset.pose === pose);
    });
  }

  function setTeacherSpeech(text) {
    teacherBubbleText.textContent = text;
    teacherBubble.classList.remove("pop");
    void teacherBubble.offsetWidth;
    teacherBubble.classList.add("pop");
  }

  function hideHint() {
    hintFlash.classList.remove("is-on");
  }

  function showHint() {
    hideHint();
    void hintFlash.getBoundingClientRect();
    hintFlash.classList.add("is-on");
  }

  function resetChalk() {
    chalkLetters.forEach((letter) => letter.classList.remove("is-on"));
    chalkUnderline.classList.remove("is-on");
  }

  function showSeated() {
    artSeated.classList.remove("is-hidden");
    boardArt.classList.add("is-hidden");
    artWalker.classList.add("is-hidden");
    artWalker.classList.remove("is-walking");
  }

  function showBoardPose(pose) {
    artSeated.classList.add("is-hidden");
    artWalker.classList.add("is-hidden");
    artWalker.classList.remove("is-walking");
    boardArt.classList.remove("is-hidden");
    setBoardPose(pose);
  }

  function setChance(value) {
    chance = Math.max(0, Math.min(100, value));
    chanceValue.textContent = `${chance}%`;
    chanceFill.style.width = `${chance}%`;
    chanceTrack.setAttribute("aria-valuenow", String(chance));
  }

  function resetSceneForIdle() {
    clearSceneTimers();
    clearQuestTimer();
    if (sceneEnterTimeout) {
      window.clearTimeout(sceneEnterTimeout);
      sceneEnterTimeout = null;
    }
    sceneState = "idle";
    setTeacherPose("call");
    setTeacherSpeech(INTRO_CALL);
    showSeated();
    hideHint();
    resetChalk();
    pupilsEl.classList.remove("cheer");
    questCard.classList.remove("show");
    questCard.setAttribute("aria-hidden", "true");
    skipSceneBtn.classList.remove("is-hidden");
    setChance(0);
    questIndex = 0;
    questAnswered = false;
    questBody.hidden = false;
    questResult.hidden = true;
  }

  /* ---------- интро ---------- */

  function startWalking() {
    artWalker.classList.remove("is-walking");
    void artWalker.getBoundingClientRect();
    artWalker.classList.add("is-walking");
    if (stepTimer) window.clearInterval(stepTimer);
    stepTimer = window.setInterval(playStep, 320);
  }

  function revealChalk() {
    resetChalk();
    chalkLetters.forEach((letter, index) => {
      addSceneTimeout(() => {
        letter.classList.add("is-on");
        playChalk();
      }, index * 280);
    });
    addSceneTimeout(() => {
      chalkUnderline.classList.add("is-on");
    }, chalkLetters.length * 280 + 120);
  }

  function revealAllChalk() {
    chalkLetters.forEach((letter) => letter.classList.add("is-on"));
    chalkUnderline.classList.add("is-on");
  }

  function finishWalking() {
    if (stepTimer) {
      window.clearInterval(stepTimer);
      stepTimer = null;
    }
    artWalker.classList.remove("is-walking");
    artWalker.classList.add("is-hidden");
    showBoardPose("board");
  }

  function startHint() {
    if (stepTimer) {
      window.clearInterval(stepTimer);
      stepTimer = null;
    }
    pupilsEl.classList.add("cheer");
    setTeacherPose("call");
    showBoardPose("wink");
    showHint();
    playDing();
    setTeacherSpeech(INTRO_HINT);
  }

  function openQuest() {
    clearSceneTimers();
    sceneState = "quest";
    skipSceneBtn.classList.add("is-hidden");
    questCard.classList.add("show");
    questCard.setAttribute("aria-hidden", "false");
    setTeacherPose("call");
    showBoardPose("wink");
    setTeacherSpeech(QUEST_PROMPT);
    setChance(0);
    questIndex = 0;
    questAnswered = false;
    questBody.hidden = false;
    questResult.hidden = true;
    renderQuestion();
  }

  function startIntro() {
    resetSceneForIdle();
    sceneState = "intro";
    skipSceneBtn.classList.remove("is-hidden");
    setTeacherSpeech(INTRO_CALL);

    if (reduceMotion) {
      addSceneTimeout(() => {
        revealAllChalk();
        startHint();
        addSceneTimeout(openQuest, 900);
      }, 650);
      return;
    }

    addSceneTimeout(() => {
      playChair();
      artSeated.classList.add("is-hidden");
      artWalker.classList.remove("is-hidden");
    }, 850);

    addSceneTimeout(startWalking, 1350);

    addSceneTimeout(finishWalking, 4500);

    addSceneTimeout(revealChalk, 4750);

    addSceneTimeout(() => {
      setTeacherPose("stern");
      showBoardPose("blush");
      setTeacherSpeech(INTRO_MISTAKE);
    }, 7000);

    addSceneTimeout(startHint, 8500);

    addSceneTimeout(openQuest, 9900);
  }

  function skipToQuest() {
    clearSceneTimers();
    artSeated.classList.add("is-hidden");
    artWalker.classList.add("is-hidden");
    artWalker.classList.remove("is-walking");
    revealAllChalk();
    showBoardPose("wink");
    setTeacherPose("call");
    pupilsEl.classList.add("cheer");
    showHint();
    playDing();
    setTeacherSpeech(INTRO_HINT);
    openQuest();
  }

  replaySceneBtn.addEventListener("click", () => {
    audio();
    clearQuestTimer();
    startIntro();
  });

  skipSceneBtn.addEventListener("click", () => {
    audio();
    skipToQuest();
  });

  /* ---------- вопросы ---------- */

  function resetQuestProgress() {
    clearQuestTimer();
    questIndex = 0;
    questAnswered = false;
    setChance(0);
    questBody.hidden = false;
    questResult.hidden = true;
  }

  function renderQuestion() {
    const sceneData = SCENES[questIndex];
    questStep.textContent = `Сцена ${questIndex + 1} / ${QUEST_TOTAL}`;
    questSituation.textContent = sceneData.situation;
    artemiyLine.innerHTML = sceneData.line;
    questOptions.innerHTML = sceneData.options
      .map(
        (option, i) =>
          `<button class="quest-option" type="button" data-i="${i}">${option.text}</button>`
      )
      .join("");
  }

  function finishQuest() {
    sceneState = "result";
    questStep.textContent = "Финал";
    questBody.hidden = true;
    questResult.hidden = false;
    resultPercent.textContent = String(chance);

    let title;
    let text;
    let reaction;

    if (chance >= 100) {
      title = "Пятёрка!";
      text = "Артемий спасён: речь звучит грамотно, а жюри аплодирует.";
      reaction = "Поздравляю, Артемий! Пятёрка заслужена.";
    } else if (chance >= 80) {
      title = "Почти идеально!";
      text = "Артемий спасён. Пара сленговых слов проскользнула, но защита удалась.";
      reaction = "Хорошая работа! Четвёрка с плюсом.";
    } else if (chance >= 60) {
      title = "Четвёрка!";
      text = "Артемий справился, но литературных ответов могло быть больше.";
      reaction = "Неплохо, но над речью ещё поработаем.";
    } else {
      title = "Тройка, но спасён!";
      text = "Защита выдержана, однако сленг почти победил.";
      reaction = "Артемий, приходи на консультацию.";
    }

    resultTitle.textContent = title;
    resultText.textContent = text;
    setTeacherPose("smile");
    showBoardPose("wink");
    pupilsEl.classList.add("cheer");
    setTeacherSpeech(reaction);
    playFinal();

    if (!reduceMotion) {
      burst(window.innerWidth / 2, window.innerHeight * 0.38, 150);
      window.setTimeout(
        () => burst(window.innerWidth * 0.25, window.innerHeight * 0.32, 70),
        280
      );
      window.setTimeout(
        () => burst(window.innerWidth * 0.75, window.innerHeight * 0.32, 70),
        520
      );
    }
  }

  questOptions.addEventListener("click", (event) => {
    const btn = event.target.closest(".quest-option");
    if (!btn || questAnswered) return;

    const option = SCENES[questIndex].options[Number(btn.dataset.i)];
    if (!option) return;

    questAnswered = true;
    $$(".quest-option", questOptions).forEach((node) => {
      node.disabled = true;
    });
    btn.classList.add(`is-${option.type}`);
    setChance(chance + option.points);
    setTeacherSpeech(option.reaction);

    if (option.type === "best") {
      setTeacherPose("smile");
      showBoardPose("wink");
      pupilsEl.classList.add("cheer");
      playCorrect();
      const rect = btn.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 50);
    } else if (option.type === "ok") {
      setTeacherPose("call");
      showBoardPose("board");
      pupilsEl.classList.remove("cheer");
      playSoft();
    } else {
      setTeacherPose("stern");
      showBoardPose("blush");
      pupilsEl.classList.remove("cheer");
      playWrong();
    }

    questNextTimer = window.setTimeout(() => {
      questNextTimer = null;
      questIndex += 1;
      questAnswered = false;

      if (questIndex < QUEST_TOTAL) {
        setTeacherPose("call");
        showBoardPose("wink");
        setTeacherSpeech(QUEST_PROMPT);
        renderQuestion();
      } else {
        finishQuest();
      }
    }, 1700);
  });

  function restartQuestOnly() {
    clearQuestTimer();
    sceneState = "quest";
    setTeacherPose("call");
    showBoardPose("wink");
    setTeacherSpeech(QUEST_PROMPT);
    pupilsEl.classList.remove("cheer");
    resetQuestProgress();
    renderQuestion();
    questCard.classList.add("show");
    questCard.setAttribute("aria-hidden", "false");
  }

  questRetry.addEventListener("click", () => {
    audio();
    restartQuestOnly();
  });

  /* ---------- вход и выход со слайда ---------- */

  function enterQuestSlide() {
    if (sceneEnterTimeout) {
      window.clearTimeout(sceneEnterTimeout);
      sceneEnterTimeout = null;
    }
    if (sceneState !== "idle") return;
    sceneEnterTimeout = window.setTimeout(() => {
      sceneEnterTimeout = null;
      if (current === total - 1) startIntro();
    }, 900);
  }

  function leaveQuestSlide() {
    if (sceneEnterTimeout) {
      window.clearTimeout(sceneEnterTimeout);
      sceneEnterTimeout = null;
    }
    if (sceneState === "intro") {
      resetSceneForIdle();
    }
  }

  function fullSceneReset() {
    resetSceneForIdle();
    setChance(0);
    questIndex = 0;
    questAnswered = false;
    questBody.hidden = false;
    questResult.hidden = true;
  }

  // начальное состояние сцены: Артемий за партой, ждём входа на слайд
  resetSceneForIdle();

  /* -------------------------------------------------------
     Навигация по слайдам
     ------------------------------------------------------- */

  const slides = $$(".slide");
  const total = slides.length;
  let current = 0;

  const progressWrap = $(".progress");
  const progressBar = $("#progressBar");
  const counterNow = $("#counterNow");
  const counterTotal = $("#counterTotal");
  const dotsWrap = $("#dots");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");

  counterTotal.textContent = String(total).padStart(2, "0");
  dotsWrap.innerHTML = slides
    .map(
      (_, i) =>
        `<button class="dot" type="button" data-nav="${i}" aria-label="Слайд ${i + 1}"></button>`
    )
    .join("");
  const dotEls = $$(".dot", dotsWrap);

  function go(index) {
    const target = Math.max(0, Math.min(total - 1, index));
    current = target;

    slides.forEach((slide, i) => {
      const isActive = i === target;
      slide.classList.toggle("active", isActive);
      slide.classList.toggle("prev", i < target);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.toggleAttribute("inert", !isActive);
    });

    dotEls.forEach((dot, i) => dot.classList.toggle("active", i === target));

    const percent = ((target + 1) / total) * 100;
    progressBar.style.width = `${percent}%`;
    progressWrap.setAttribute("aria-valuenow", String(Math.round(percent)));

    counterNow.textContent = String(target + 1).padStart(2, "0");
    prevBtn.disabled = target === 0;
    nextBtn.disabled = target === total - 1;

    slides[target].scrollTop = 0;

    if (target === total - 1) {
      enterQuestSlide();
    } else {
      leaveQuestSlide();
    }

    // ссылку можно шарить: index.html#3 откроет третий слайд
    try {
      history.replaceState(null, "", `#${target + 1}`);
    } catch (err) {
      /* на file:// некоторые браузеры запрещают replaceState — не критично */
    }
  }

  function resetAll() {
    resetDialogues();
    fullSceneReset();

    dictGrid.querySelectorAll(".flip-card.flipped").forEach((card) => {
      card.classList.remove("flipped");
      card.setAttribute("aria-pressed", "false");
    });
    updateFlipCount();
  }

  nextBtn.addEventListener("click", () => go(current + 1));
  prevBtn.addEventListener("click", () => go(current - 1));

  dotsWrap.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-nav]");
    if (dot) go(Number(dot.dataset.nav));
  });

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-go]");
    if (!btn) return;

    const dir = btn.dataset.go;

    if (dir === "next") {
      go(current + 1);
    } else if (dir === "prev") {
      go(current - 1);
    } else {
      const n = Number(dir);
      if (!Number.isFinite(n)) return;
      if (n === 0) resetAll();
      go(n);
    }
  });

  /* -------------------------------------------------------
     Клавиатура
     ------------------------------------------------------- */

  document.addEventListener("keydown", (event) => {
    const tag = (event.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    // пробел на кнопке — это её нажатие, а не листание
    if (event.key === " " && event.target.closest && event.target.closest("button, [role='button']")) {
      return;
    }

    if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      go(current + 1);
    } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
      event.preventDefault();
      go(current - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(total - 1);
    }
  });

  /* -------------------------------------------------------
     Свайпы на телефоне
     ------------------------------------------------------- */

  const stage = $("#stage");
  let touchStartX = 0;
  let touchStartY = 0;
  let touchActive = false;
  let lastSwipeAt = 0;

  stage.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) {
        touchActive = false;
        return;
      }
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
      touchActive = true;
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchend",
    (event) => {
      if (!touchActive) return;
      touchActive = false;

      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;

      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        lastSwipeAt = Date.now();
        if (dx < 0) {
          go(current + 1);
        } else {
          go(current - 1);
        }
      }
    },
    { passive: true }
  );

  // после свайпа не даём случайному клику перевернуть карточку
  document.addEventListener(
    "click",
    (event) => {
      if (Date.now() - lastSwipeAt < 320) {
        event.stopPropagation();
        event.preventDefault();
      }
    },
    true
  );

  /* -------------------------------------------------------
     Старт
     ------------------------------------------------------- */

  const fromHash = Number((window.location.hash || "").slice(1));
  const startSlide = Number.isInteger(fromHash) && fromHash >= 1 && fromHash <= total ? fromHash - 1 : 0;
  go(startSlide);
})();
