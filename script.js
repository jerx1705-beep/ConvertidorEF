const celsiusInput = document.getElementById('celsius');
const fahrenheitDisplay = document.getElementById('fahrenheit');
const stateDisplay = document.getElementById('state');
const descriptionDisplay = document.getElementById('description');

function actualizar() {
    const celsius = parseFloat(celsiusInput.value) || 0;
    const fahrenheit = (celsius * 9 / 5) + 32;
    
    fahrenheitDisplay.textContent = fahrenheit.toFixed(2) + ' F';

    let estado = '';
    let descripcion = '';

    if (celsius < 0) {
        estado = 'SOLIDO';
        descripcion = 'Hielo (menos de 0C)';
    } else if (celsius <= 100) {
        estado = 'LIQUIDO';
        descripcion = 'Agua (0C - 100C)';
    } else {
        estado = 'GAS';
        descripcion = 'Vapor (mas de 100C)';
    }

    stateDisplay.textContent = estado;
    descriptionDisplay.textContent = descripcion;
}

celsiusInput.addEventListener('input', actualizar);
actualizar();