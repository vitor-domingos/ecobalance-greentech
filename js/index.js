function calculateImpact() {
    const km = document.getElementById('kmInput').value;
    const energy = document.getElementById('energyInput').value;
    const resultBox = document.getElementById('result-box');
    const impactText = document.getElementById('impact-value');
    const msgText = document.getElementById('impact-msg');

    if (!km || !energy) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // Cálculos simplificados (Fatores de emissão médios)
    const carbonFromTransport = km * 0.12; // 120g CO2 por km
    const carbonFromEnergy = energy * 0.5;   // 500g CO2 por kWh
    const totalCarbon = (carbonFromTransport + carbonFromEnergy).toFixed(2);

    resultBox.classList.remove('hidden');
    impactText.innerText = `${totalCarbon} kg de CO2/mês`;

    if (totalCarbon < 100) {
        msgText.innerText = "Excelente! Seu impacto é baixo. 🍃";
        msgText.style.color = "#2d6a4f";
    } else if (totalCarbon < 300) {
        msgText.innerText = "Sua pegada é moderada. Considere plantar uma árvore! 🌳";
        msgText.style.color = "#a47148";
    } else {
        msgText.innerText = "Alerta: Seu impacto está alto. Busque soluções GreenTech! ⚠️";
        msgText.style.color = "#c94c4c";
    }
}