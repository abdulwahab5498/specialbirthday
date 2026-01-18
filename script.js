function startEverything() {
    document.getElementById('music-container').style.display = 'none';
    document.getElementById('birthdaySong').play();
    startTypewriter();
    setInterval(createHeart, 300);
}

function startTypewriter() {
    const text = "You are the most amazing person in my life. Every day feels like a dream with you... Happy Birthday My Queen! ❤️";
    let i = 0;
    function type() {
        if (i < text.length) {
            document.getElementById("typewriter").innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 100);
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

const noBtn = document.getElementById('noBtn');
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});

document.getElementById('yesBtn').addEventListener('click', () => {
    alert("I love you more than words can say! 💍❤️");
});
