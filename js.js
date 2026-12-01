const a = document.getElementById('a');
const b = document.getElementById('b');

a.addEventListener('click', (e) => {
    if (e.target.nodeName == 'BUTTON') {
        switch (e.target.textContent) {
            case 'C':
                clear();
                break;
            case 'DEL':
                deleteonevaluo();
                break;
            case '=':
                evaluate();
                break;
            default:
                addtob(e.target.textContent);
                break;
        }
    }
});

function clear() {
    b.textContent = ''; // لمسح المحتوى المكتوب
}

function addtob(valuo) {
    b.textContent = b.textContent + valuo;
}

function deleteonevaluo() {
    b.textContent = b.textContent.slice(0, -1);
}

function evaluate() {
    try {
        b.textContent = eval(b.textContent);
    } catch {
        b.textContent = 'Error';
    }
}