const display = document.getElementById('display');
const historyList = document.getElementById('historyList');
let history = [];

// Append value to display
function appendValue(val) {
    display.value += val;
}

// Clear display
function clearDisplay() {
    display.value = '';
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Factorial function
function factorial(n) {
    n = Math.floor(n);
    if (n < 0) return NaN;
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) result *= i;
    return result;
}

// Safe calculation
function calculateResult() {
    try {
        const sanitized = display.value
            .replace(/Math\.PI/g, `${Math.PI}`)
            .replace(/Math\.E/g, `${Math.E}`);
        const result = Function(`"use strict"; return (${sanitized})`)();
        display.value = result;

        // Add to history
        addToHistory(`${sanitized} = ${result}`);
    } catch {
        display.value = 'Error';
    }
}

// Add to history
function addToHistory(entry) {
    history.unshift(entry);
    if (history.length > 10) history.pop(); // Keep last 10
    renderHistory();
}

// Render history
function renderHistory() {
    historyList.innerHTML = '';
    history.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        li.onclick = () => display.value = item.split('=')[0].trim();
        historyList.appendChild(li);
    });
}

// Copy display value
function copyDisplay() {
    navigator.clipboard.writeText(display.value)
        .then(() => alert('Copied!'))
        .catch(() => alert('Copy failed'));
}

// Keyboard support
document.addEventListener('keydown', function(e) {
    const allowed = '0123456789+-*/().';
    if (allowed.includes(e.key)) appendValue(e.key);
    else if (e.key === 'Enter') calculateResult();
    else if (e.key === 'Backspace') deleteLast();
    else if (e.key === 'Escape') clearDisplay();

    // Real-time function suggestion
    if (e.key.toLowerCase() === 's') appendValue('Math.sin(');
    if (e.key.toLowerCase() === 'c') appendValue('Math.cos(');
    if (e.key.toLowerCase() === 't') appendValue('Math.tan(');
});

// Paste support
display.addEventListener('paste', function(e) {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text');
    if (/^[0-9+\-*/().eπ\s]*$/.test(pasteData)) display.value += pasteData;
});

// Theme toggle
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const buttons = document.querySelectorAll('button');
    buttons.forEach(b => b.classList.toggle('light'));
});