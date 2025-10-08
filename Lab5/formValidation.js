const form = document.getElementById('form');
const result = document.getElementById('result');

function validate(event) {
    // event is an event object which has all the information about the current event
    // we will use the event object to prevent the page from refreshing
    event.preventDefault();

    let num1 = document.getElementById('num1').value;
    let num2 = document.getElementById('num2').value;

    let sum = parseInt(num1) + parseInt(num2);

    // using ternary conditional operator
    result.textContent = `Result: ${isNaN(sum) ? 'Invalid input' : sum}`;
}

form.addEventListener('submit', validate);
