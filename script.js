function changeText() {
    const greeting = document.getElementById('greeting');
    if (greeting.innerText === 'Привет, мир!') {
        greeting.innerText = 'Привет, JavaScript!';
        greeting.style.color = '#4CAF50';
    } else {
        greeting.innerText = 'Привет, мир!';
        greeting.style.color = '#333';
    }
}