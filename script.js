const stampMessages = {
  coragem:
    "Que a coragem que trouxe vocês até aqui acompanhe cada reunião, cada decisão e cada porta que o novo trabalho abrir.",
  riso:
    "Que nunca falte riso fácil, comida boa e aquela conversa que transforma qualquer dia comum em lembrança bonita.",
  familia:
    "Família não depende de CEP. Onde houver carinho, chamada de vídeo e reencontro, vocês continuam pertinho.",
  casa:
    "Que a nova casa tenha cheiro de paz, mesa cheia e espaço para receber todo mundo que já está com saudade.",
  prosperidade:
    "Que esse emprego melhor seja só o começo de uma fase próspera, justa e cheia de reconhecimento.",
  saudade:
    "A saudade vai bater, mas ela vem com orgulho: orgulho de ver Donizete e Keila seguindo em frente com fé."
};

const souvenirMessages = {
  abraço:
    "Abraços demorados guardados. Eles vão junto para lembrar que todo reencontro merece tempo.",
  torcida:
    "Torcida forte guardada. A cada conquista de vocês, daqui vai ter comemoração.",
  historia:
    "Histórias de família guardadas. Algumas viagens mudam o mapa, mas não apagam a origem.",
  cafe:
    "Café de reencontro guardado. Já fica combinado: a próxima conversa precisa de xícara cheia."
};

const messageTemplates = {
  carinho:
    "Donizete e Keila, que essa nova fase chegue com prosperidade, paz e muitas portas abertas. Vocês vão fazer falta na cidade, mas seguem presentes no nosso coração. Boa viagem, meus padrinhos queridos!",
  engracado:
    "Donizete e Keila, oficialmente autorizamos vocês a irem atrás desse emprego melhor, mas com uma condição: voltar para visitar e trazer histórias boas. Boa viagem, padrinho e madrinha!",
  emocionado:
    "Donizete e Keila, despedida nunca é simples quando o carinho é grande. Que Deus ilumine cada passo nessa nova cidade, que o trabalho novo recompense a coragem de vocês e que a saudade vire reencontro logo."
};

const stampButtons = [...document.querySelectorAll(".stamp-card")];
const passportProgress = document.querySelector("#passportProgress");
const passportMessage = document.querySelector("#passportMessage");
const souvenirButtons = [...document.querySelectorAll(".souvenir")];
const suitcase = document.querySelector("#suitcase");
const packedItems = document.querySelector("#packedItems");
const packedCount = document.querySelector("#packedCount");
const luggageNote = document.querySelector("#luggageNote");
const toneButtons = [...document.querySelectorAll(".segmented__button")];
const senderName = document.querySelector("#senderName");
const messageOutput = document.querySelector("#messageOutput");
const generateMessage = document.querySelector("#generateMessage");
const copyMessage = document.querySelector("#copyMessage");
const finalReveal = document.querySelector("#finalReveal");
const finalLetter = document.querySelector("#finalLetter");
const toast = document.querySelector("#toast");
const confettiCanvas = document.querySelector("#confettiCanvas");
const confettiContext = confettiCanvas.getContext("2d");

const state = {
  stamps: new Set(),
  packed: new Set(),
  tone: "carinho",
  particles: [],
  toastTimer: null
};

function resizeCanvas() {
  const pixelRatio = window.devicePixelRatio || 1;
  confettiCanvas.width = Math.floor(window.innerWidth * pixelRatio);
  confettiCanvas.height = Math.floor(window.innerHeight * pixelRatio);
  confettiContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function showToast(message) {
  window.clearTimeout(state.toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  state.toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function burstConfetti(amount = 90) {
  const colors = ["#f0bd4d", "#df6857", "#177f83", "#6f965f", "#fffaf1"];
  for (let index = 0; index < amount; index += 1) {
    state.particles.push({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 180,
      y: window.innerHeight * 0.22 + Math.random() * 80,
      vx: (Math.random() - 0.5) * 8,
      vy: Math.random() * -5 - 2,
      gravity: 0.12 + Math.random() * 0.08,
      size: 6 + Math.random() * 8,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.24,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 120 + Math.random() * 50
    });
  }
}

function animateConfetti() {
  confettiContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

  state.particles = state.particles.filter((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += particle.gravity;
    particle.rotation += particle.spin;
    particle.life -= 1;

    confettiContext.save();
    confettiContext.translate(particle.x, particle.y);
    confettiContext.rotate(particle.rotation);
    confettiContext.fillStyle = particle.color;
    confettiContext.fillRect(
      -particle.size / 2,
      -particle.size / 4,
      particle.size,
      particle.size / 2
    );
    confettiContext.restore();

    return particle.life > 0 && particle.y < window.innerHeight + 40;
  });

  window.requestAnimationFrame(animateConfetti);
}

function updatePassport(stampKey) {
  state.stamps.add(stampKey);
  passportProgress.textContent = `${state.stamps.size}/6`;
  passportMessage.textContent = stampMessages[stampKey];

  if (state.stamps.size === stampButtons.length) {
    burstConfetti(120);
    showToast("Passaporte completo: saudade carimbada com sucesso.");
  }
}

function packSouvenir(itemKey) {
  if (state.packed.has(itemKey)) {
    return;
  }

  state.packed.add(itemKey);
  const sourceButton = document.querySelector(`[data-item="${itemKey}"]`);
  sourceButton.classList.add("is-packed");
  sourceButton.setAttribute("aria-pressed", "true");

  const chip = document.createElement("span");
  chip.className = "packed-chip";
  chip.textContent = sourceButton.textContent.trim();
  packedItems.append(chip);

  packedCount.textContent = `${state.packed.size} de ${souvenirButtons.length} lembranças guardadas`;
  luggageNote.textContent = souvenirMessages[itemKey];

  if (state.packed.size === souvenirButtons.length) {
    suitcase.classList.add("is-ready");
    burstConfetti(120);
    showToast("Mala fechada com amor, coragem e café marcado.");
  }
}

function currentSignature() {
  const name = senderName.value.trim();
  return name ? `\n\nCom carinho,\n${name}` : "";
}

function refreshMessage() {
  messageOutput.value = `${messageTemplates[state.tone]}${currentSignature()}`;
}

async function copyGeneratedMessage() {
  refreshMessage();

  try {
    await navigator.clipboard.writeText(messageOutput.value);
    showToast("Recado copiado.");
  } catch (error) {
    messageOutput.focus();
    messageOutput.select();
    showToast("Texto selecionado para copiar.");
  }
}

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scroll);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelector("#heroConfetti").addEventListener("click", () => {
  burstConfetti(110);
});

stampButtons.forEach((button) => {
  button.addEventListener("click", () => {
    stampButtons.forEach((stamp) => stamp.classList.remove("is-active"));
    button.classList.add("is-active");
    updatePassport(button.dataset.stamp);
  });
});

souvenirButtons.forEach((button) => {
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", () => {
    packSouvenir(button.dataset.item);
  });

  button.addEventListener("dragstart", (event) => {
    button.classList.add("is-dragging");
    event.dataTransfer.setData("text/plain", button.dataset.item);
  });

  button.addEventListener("dragend", () => {
    button.classList.remove("is-dragging");
  });
});

suitcase.addEventListener("dragover", (event) => {
  event.preventDefault();
  suitcase.classList.add("is-over");
});

suitcase.addEventListener("dragleave", () => {
  suitcase.classList.remove("is-over");
});

suitcase.addEventListener("drop", (event) => {
  event.preventDefault();
  suitcase.classList.remove("is-over");
  packSouvenir(event.dataTransfer.getData("text/plain"));
});

suitcase.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  event.preventDefault();
  const nextItem = souvenirButtons.find((button) => !state.packed.has(button.dataset.item));
  if (nextItem) {
    packSouvenir(nextItem.dataset.item);
  }
});

toneButtons.forEach((button) => {
  button.addEventListener("click", () => {
    toneButtons.forEach((tone) => tone.classList.remove("is-active"));
    button.classList.add("is-active");
    state.tone = button.dataset.tone;
    refreshMessage();
  });
});

senderName.addEventListener("input", refreshMessage);
generateMessage.addEventListener("click", () => {
  refreshMessage();
  showToast("Recado atualizado.");
});
copyMessage.addEventListener("click", copyGeneratedMessage);

finalReveal.addEventListener("click", () => {
  finalLetter.hidden = false;
  finalLetter.classList.add("is-visible");
  burstConfetti(150);
  showToast("Mensagem final aberta.");
});

resizeCanvas();
refreshMessage();
animateConfetti();
window.addEventListener("resize", resizeCanvas);
