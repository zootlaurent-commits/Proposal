const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const response = document.getElementById('response');

let noClicks = 0;

// Yes button click
yesButton.addEventListener('click', () => {
    response.textContent = "Yay! 💖 I'm so happy!";
    // Hide all buttons after yes
    document.querySelectorAll('button').forEach(btn => btn.style.display = 'none');
});

// No button click
noButton.addEventListener('click', () => {
    noClicks++;

    // Create a new Yes button every time No is clicked
    const newYes = document.createElement('button');
    newYes.textContent = "Yes 💘";
    newYes.style.position = 'absolute';
    newYes.style.left = Math.random() * (window.innerWidth - 100) + 'px';
    newYes.style.top = Math.random() * (window.innerHeight - 50) + 'px';
    newYes.style.backgroundColor = '#ff4d6d';
    newYes.style.color = 'white';
    newYes.style.padding = '10px 20px';
    newYes.style.borderRadius = '10px';
    newYes.style.fontSize = '1.2em';
    newYes.style.cursor = 'pointer';

    // Clicking any new Yes button
    newYes.addEventListener('click', () => {
        response.textContent = "Yay! 💖 You said YES!";
        document.querySelectorAll('button').forEach(btn => btn.style.display = 'none');
    });

    document.body.appendChild(newYes);

    // Move the No button to a random location
    const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - noButton.offsetHeight);
    noButton.style.position = 'absolute';
    noButton.style.left = x + 'px';
    noButton.style.top = y + 'px';
});