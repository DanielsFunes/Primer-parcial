  function calcular() {
      const base = parseFloat(document.getElementById("base").value);
      const altura = parseFloat(document.getElementById("altura").value);

      if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
        alert("Por favor, ingrese valores válidos mayores que cero.");
        return;
      }

      const area = base * altura;
      const perimetro = 2 * (base + altura);

      document.getElementById("resultado").innerHTML = `
        <p>Área del rectángulo: <strong>${area.toFixed(2)}</strong></p>
        <p>Perímetro del rectángulo: <strong>${perimetro.toFixed(2)}</strong></p>
      `;
    }