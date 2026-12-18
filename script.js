const gif = document.querySelector('.giffy');
const yesBtn = document.querySelector('.yes');
const noBtn = document.querySelector('.no');
const question = document.querySelector('.question');
const buttons = document.querySelector('.buttons');
const text = document.querySelector('.text');

const phrases = [
    'почему нет?',
    'ты не хочешь?:(',
    'всё ещё нет?',
    'должно быть да!',
    'дааа ;)'
];

const gifs = [
    'hug-me-im-sad.jpg',
    'goma-peach.jpg',
    'cash-app-empty.jpg',
    'sad.jpg',
    'cry-cute.jpg',
    'reaction-sad.jpg'
];

const heartSrc = 'Heart_corazón.svg.png';
const heartLifetimeMs = 1500;

let noCount = 0;

function yes() {
    text.style.display = 'block';
    buttons.style.display = 'none';
    question.textContent = 'Ура! Ты сделал(а) моё сердце счастливым';
    gif.src = 'giphy.gif';
    createHearts(100);
}

function no() {
    if (noCount < phrases.length) {
        noBtn.style.position = 'fixed';
        noBtn.textContent = phrases[noCount];

        const maxX = Math.max(0, window.innerWidth - noBtn.offsetWidth);
        const maxY = Math.max(0, window.innerHeight - noBtn.offsetHeight);
        noBtn.style.left = `${Math.random() * maxX}px`;
        noBtn.style.top = `${Math.random() * maxY}px`;

        gif.src = gifs[noCount % gifs.length];
        noCount++;
    } else {
        yes();
    }
}

function createHearts(numbers) {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < numbers; i++) {
        const heart = document.createElement('img');
        const size = Math.floor(Math.random() * 51) + 50;
        const maxX = Math.max(0, window.innerWidth - size);
        const maxY = Math.max(0, window.innerHeight - size);

        heart.src = heartSrc;
        heart.alt = 'Heart';
        heart.classList.add('heart', `heart${(i % 3) + 1}`);
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${Math.random() * maxX}px`;
        heart.style.top = `${Math.random() * maxY}px`;

        fragment.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, heartLifetimeMs);
    }

    document.body.appendChild(fragment);
}