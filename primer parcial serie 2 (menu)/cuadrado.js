  function calcular() {
            const lado = parseFloat(document.getElementById("lado").value);

            if (isNaN(lado) || lado <= 0) {
                alert("Por favor, ingrese un valor válido mayor que cero.");
                return;
            }

            const area = lado * lado;
            const perimetro = 4 * lado;

            document.getElementById("resultado").innerHTML = `
                <p>Área: ${area.toFixed(2)}</p>
                <p>Perímetro: ${perimetro.toFixed(2)}</p>
            `;
        }