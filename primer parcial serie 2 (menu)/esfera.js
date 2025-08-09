function calcularEsfera() {
  const radio = parseFloat(document.getElementById("radio").value);

  if (isNaN(radio) || radio <= 0) {
    alert("Por favor, ingresa un valor válido para el radio.");
    return;
  }

  const area = 4 * Math.PI * Math.pow(radio, 2);
  document.getElementById("resultado").innerText = `Área: ${area.toFixed(2)} unidades²`;
}
