// Referencias a elementos del DOM
const amountInput = document.getElementById('amount-input');
const okBtn = document.getElementById('ok-btn');
const deleteBtn = document.getElementById('delete-btn');
const numberBtns = document.querySelectorAll('.number-btn');
const modal = document.getElementById('modal');
const modalMessage = document.getElementById('modal-message');
const modalClose = document.getElementById('modal-close');

// Prevenir entrada de teclado físico en el campo de monto
amountInput.addEventListener('keydown', (e) => {
    e.preventDefault();
});

amountInput.addEventListener('keypress', (e) => {
    e.preventDefault();
});

amountInput.addEventListener('paste', (e) => {
    e.preventDefault();
});

// Función para agregar dígito al monto
function addDigit(digit) {
    let currentValue = amountInput.value;
    
    // Si el campo está vacío y se intenta agregar un punto, no hacer nada
    if (digit === '.' && currentValue === '') {
        return;
    }
    
    // Si ya hay un punto y se intenta agregar otro, no hacer nada
    if (digit === '.' && currentValue.includes('.')) {
        return;
    }
    
    // Si hay un punto, verificar que no haya más de 2 decimales
    if (currentValue.includes('.')) {
        const decimalPart = currentValue.split('.')[1];
        if (decimalPart.length >= 2) {
            return; // Ya hay 2 decimales, no agregar más
        }
    }
    
    // Agregar el dígito
    amountInput.value = currentValue + digit;
}

// Función para borrar un carácter
function deleteCharacter() {
    let currentValue = amountInput.value;
    if (currentValue.length > 0) {
        amountInput.value = currentValue.slice(0, -1);
    }
}

// Función para validar el monto
function validateAmount() {
    const value = amountInput.value.trim();
    
    // Validaciones
    if (value === '' || value === '.') {
        showMessage('Por favor, ingrese un monto válido.', 'error');
        return false;
    }
    
    const numValue = parseFloat(value);
    
    if (isNaN(numValue)) {
        showMessage('El monto ingresado no es válido.', 'error');
        return false;
    }
    
    if (numValue <= 0) {
        showMessage('El monto debe ser mayor a cero.', 'error');
        return false;
    }
    
    // Validar formato de decimales (máximo 2)
    const decimalPart = value.split('.')[1];
    if (decimalPart && decimalPart.length > 2) {
        showMessage('El monto no puede tener más de 2 decimales.', 'error');
        return false;
    }
    
    return true;
}

// Función para mostrar mensaje en modal
function showMessage(message, type = 'success') {
    modalMessage.textContent = message;
    modalMessage.className = type;
    modal.classList.add('active');
}

// Función para cerrar el modal
function closeModal() {
    modal.classList.remove('active');
}

// Event listeners para botones numéricos
numberBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-value');
        addDigit(value);
    });
});

// Event listener para botón de borrar
deleteBtn.addEventListener('click', () => {
    deleteCharacter();
});

// Event listener para botón OK
okBtn.addEventListener('click', () => {
    if (validateAmount()) {
        const amount = parseFloat(amountInput.value);
        showMessage(`Monto válido: $${amount.toFixed(2)}\n¿Desea continuar?`, 'success');
    }
});

// Event listener para cerrar modal
modalClose.addEventListener('click', closeModal);

// Cerrar modal al hacer clic fuera de él
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Prevenir que el campo de monto sea enfocado accidentalmente
amountInput.addEventListener('focus', (e) => {
    e.target.blur();
});