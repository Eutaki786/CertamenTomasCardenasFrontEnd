// Validar que los ratings no superen 5 ni sean menores a 1 en tiempo real
document.querySelectorAll('.rating').forEach(ratingInput => {
    ratingInput.addEventListener('input', function() {
        const value = parseFloat(this.value);
        if (value > 5) {
            this.value = 5;
        }
        if (value < 1 && value > 0) {
            this.value = 1;
        }
    });
    
    ratingInput.addEventListener('change', function() {
        const value = parseFloat(this.value);
        if (value > 5) {
            this.value = 5;
        }
        if (value < 1 && value > 0) {
            this.value = 1;
        }
    });
});

// Actualizar suma de pesos en tiempo real
document.querySelectorAll('.weight').forEach(weightInput => {
    weightInput.addEventListener('input', function() {
        actualizarSumaPesos();
    });
});

function actualizarSumaPesos() {
    const aspectRows = document.querySelectorAll('.aspect-row');
    let totalWeight = 0;
    
    aspectRows.forEach(row => {
        const weight = parseFloat(row.querySelector('.weight').value) || 0;
        totalWeight += weight;
    });
    
    document.getElementById('weight-total').textContent = totalWeight;
}

// Botón Calcular satisfacción
document.getElementById('btn-calculate').addEventListener('click', function() {
    const name = document.getElementById('client-name').value.trim();
    const branch = document.getElementById('branch').value.trim();
    const aspectRows = document.querySelectorAll('.aspect-row');
    const errorContainer = document.getElementById('error-container');
    const resultArea = document.getElementById('result-area');
    
    let errors = [];
    let totalWeight = 0;
    let weightedScore = 0;

    // Validación: Nombre y sucursal obligatorios
    if (!name) {
        errors.push("Nombre del cliente requerido.");
    }
    if (!branch) {
        errors.push("Sucursal requerida.");
    }

    // Validar cada aspecto
    aspectRows.forEach((row, index) => {
        const aspectName = row.querySelector('.aspect-name').value.trim();
        const ratingValue = row.querySelector('.rating').value.trim();
        const weightValue = row.querySelector('.weight').value.trim();
        const rating = parseFloat(ratingValue);
        const weight = parseFloat(weightValue);

        // Validar nombre del aspecto
        if (!aspectName) {
            errors.push(`Aspecto ${index + 1}: nombre requerido.`);
        }
        
        // Validar calificación (1-5)
        if (!ratingValue || isNaN(rating) || rating < 1 || rating > 5) {
            errors.push(`Aspecto ${index + 1}: calificación 1-5.`);
        }
        
        // Validar peso (0-100)
        if (!weightValue || isNaN(weight) || weight < 0 || weight > 100) {
            errors.push(`Aspecto ${index + 1}: peso 0-100%.`);
        }

        // Acumular totales (solo si son válidos)
        if (!isNaN(weight)) {
            totalWeight += weight;
        }
        if (!isNaN(rating) && !isNaN(weight)) {
            weightedScore += (rating * (weight / 100));
        }
    });

    // Validar suma de pesos = 100%
    if (totalWeight !== 100) {
        errors.push(`Pesos deben sumar 100% (actual: ${totalWeight}%).`);
    }

    // Mostrar errores o resultado
    if (errors.length > 0) {
        errorContainer.innerHTML = "<ul>" + errors.map(e => `<li>• ${e}</li>`).join('') + "</ul>";
        errorContainer.style.display = 'block';
        resultArea.style.display = 'none';
    } else {
        errorContainer.style.display = 'none';
        mostrarResultado(name, branch, weightedScore);
    }
});

// Función para mostrar el resultado con categoría
function mostrarResultado(name, branch, score) {
    const resultArea = document.getElementById('result-area');
    let categoria = "";
    let cssClass = "";

    // Determinar categoría según puntuación
    if (score >= 4.5) {
        categoria = "Cliente Promotor";
        cssClass = "promotor";
    } else if (score >= 3.5) {
        categoria = "Cliente Satisfecho";
        cssClass = "satisfecho";
    } else if (score >= 2.5) {
        categoria = "Cliente Neutral";
        cssClass = "neutral";
    } else {
        categoria = "Cliente Detractor";
        cssClass = "detractor";
    }

    resultArea.className = `result-box ${cssClass}`;
    resultArea.innerHTML = `
        <p class="result-client"><strong>${name}</strong> · Sucursal: ${branch}</p>
        <p class="result-score">Puntaje: <strong>${score.toFixed(2)}</strong></p>
        <p class="result-category">${categoria}</p>
    `;
    resultArea.style.display = 'block';
}