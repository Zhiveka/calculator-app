function calc(op) {
    const a =
parseFloat(document.getElementById('num1').value)|| 0;
    const b =
parseFloat(document.getElementById('num2').value)|| 0;
    let res;

switch (op) {
    case '+': res = a+b; break;
    case '-': res = a-b; break;
    case '*': res = a*b; break;
    case '/': res = b ? a / b: 'Error: divide by zero'; break;
}

document.getElementById(`result`).textContent =`Result: ${res}`;
}

function clearCalc() {
    document.getElementById('num1').value ='';
    document.getElementById('num2').value = '';
    document.getElementById('result').textContent ='';
}
