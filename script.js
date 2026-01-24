function startEverything() {
    document.getElementById('music-container').style.display = 'none';
    document.getElementById('birthdaySong').play();
    startTypewriter();
    setInterval(createHeart, 300);
}

function startTypewriter() {
    const text = "Every second I spent coding this, I was thinking about you... Scroll down, I have a surprise for you! ❤️";
    let i = 0;
    const speed = 70;
    function type() {
        if (i < text.length) {
            document.getElementById("typewriter").innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

function showFinalPage() {
    document.getElementById('main-content').style.display = 'none';
    document.getElementById('final-page').style.display = 'flex';
    window.scrollTo(0, 0);
}

const noBtn = document.getElementById('noBtn');
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 150);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});
