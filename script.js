const displayEl = document.getElementById('display');
const keys = document.querySelectorAll('.btn');

let expression = '';

function updateDisplay(value){
	displayEl.textContent = value === '' ? '0' : String(value).slice(0, 18);
}

function appendValue(val){
	// Prevent multiple leading zeros
	if(expression === '0' && val === '0') return;
	expression += val;
	updateDisplay(expression);
}

function clearAll(){ expression = ''; updateDisplay(''); }

function backspace(){ expression = expression.slice(0, -1); updateDisplay(expression); }

function sanitizeForEval(expr){
	// Replace Unicode operator chars with JS operators
	return expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
}

function evaluateExpression(){
	if(!expression) return;
	try{
		const sanitized = sanitizeForEval(expression);
		// Use Function constructor to evaluate safely in local scope
		const result = Function(`return (${sanitized})`)();
		expression = String(result);
		updateDisplay(expression);
	}catch(e){
		updateDisplay('Error');
		expression = '';
	}
}

keys.forEach(key => {
	key.addEventListener('click', e => {
		const v = key.getAttribute('data-value');
		const action = key.getAttribute('data-action');
		if(action === 'clear') return clearAll();
		if(action === 'back') return backspace();
		if(action === 'evaluate') return evaluateExpression();
		if(v) appendValue(v);
	});
});

// Keyboard support
window.addEventListener('keydown', (e) => {
	const key = e.key;
	if(/^[0-9]$/.test(key)){
		appendValue(key);
		return;
	}
	if(key === '.' ) { appendValue('.'); return; }
	if(key === 'Enter') { evaluateExpression(); return; }
	if(key === 'Backspace') { backspace(); return; }
	if(key === 'Escape') { clearAll(); return; }
	if(['+','-','*','/'].includes(key)) { appendValue(key); return; }
});

// Initialize
updateDisplay('');
