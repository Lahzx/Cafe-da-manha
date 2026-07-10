const kitNames = {
  essencial: "Essencial",
  classico: "Clássico",
  premium: "Premium",
};

const serviceNames = {
  retirada: "Retirada",
  entrega: "Entrega",
  montagem: "Entrega + montagem",
};

const form = document.querySelector("#quoteForm");
const peopleInput = document.querySelector("#people");
const kitInput = document.querySelector("#kit");
const serviceInput = document.querySelector("#service");
const locationInput = document.querySelector("#location");
const cakeWeightInput = document.querySelector("#cakeWeight");
const estimateTotal = document.querySelector("#estimateTotal");
const summaryText = document.querySelector("#summaryText");
const copyButton = document.querySelector("#copyQuote");
const whatsLink = document.querySelector("#whatsLink");
const whatsappNumber = "5515981265719";

function selectedAddons() {
  return [...document.querySelectorAll(".addons input:checked")].map((input) => input.value);
}

function calculateQuote() {
  const people = Math.max(Number(peopleInput.value) || 0, 10);
  const kit = kitInput.value;
  const service = serviceInput.value;
  const addons = selectedAddons();
  const cakeWeight = Math.max(Number(cakeWeightInput.value) || 0, 1);

  const addonLabels = addons.length
    ? addons
        .map((addon) => {
          if (addon === "suco") return "sucos naturais";
          if (addon === "decoracao") return "decoração da mesa";
          return `bolo de festa decorado (${cakeWeight} kg)`;
        })
        .join(", ")
    : "sem adicionais";

  const location = locationInput.value.trim() || "local a confirmar";
  const message = `Olá, Café com Sabor Ojeda! Quero um orçamento de café da manhã.\n\nPessoas: ${people}\nKit: ${kitNames[kit]}\nServiço: ${serviceNames[service]}\nLocal: ${location}\nAdicionais: ${addonLabels}\n\nPode me enviar disponibilidade, cardápio final e valor do orçamento?`;

  estimateTotal.textContent = "Sob consulta";
  summaryText.textContent = `${kitNames[kit]} para ${people} pessoas, ${serviceNames[
    service
  ].toLowerCase()}, ${addonLabels}.`;
  whatsLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return { message };
}

function refreshQuote() {
  calculateQuote();
}

form.addEventListener("input", refreshQuote);
form.addEventListener("change", refreshQuote);

copyButton.addEventListener("click", async () => {
  const { message } = calculateQuote();

  try {
    await navigator.clipboard.writeText(message);
    copyButton.textContent = "Pedido copiado";
  } catch {
    copyButton.textContent = "Selecione e copie";
    window.prompt("Copie o pedido:", message);
  }

  window.setTimeout(() => {
    copyButton.textContent = "Copiar pedido";
  }, 2200);
});

refreshQuote();
