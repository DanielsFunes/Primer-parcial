function calcularArea() {
  const base = parseFloat(document.getElementById("base").value);
  const altura = parseFloat(document.getElementById("altura").value);

  if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
    alert("Por favor, ingresa valores válidos para base y altura.");
    return;
  }

  const area = (base * altura) / 2;

  document.getElementById("resultado").innerHTML = 
    `<strong>Área del triángulo:</strong> ${area.toFixed(2)} unidades²`;
}

function calcularPerimetro() {
  const lado1 = parseFloat(document.getElementById("lado1").value);
  const lado2 = parseFloat(document.getElementById("lado2").value);
  const lado3 = parseFloat(document.getElementById("lado3").value);

  if (
    isNaN(lado1) || isNaN(lado2) || isNaN(lado3) ||
    lado1 <= 0 || lado2 <= 0 || lado3 <= 0
  ) {
    alert("Por favor, ingresa valores válidos para los tres lados.");
    return;
  }

  const perimetro = lado1 + lado2 + lado3;

  document.getElementById("resultado").innerHTML = 
    `<strong>Perímetro del triángulo:</strong> ${perimetro.toFixed(2)} unidades`;
}
