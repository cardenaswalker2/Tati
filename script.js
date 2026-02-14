document.addEventListener('DOMContentLoaded', () => {

    const startBtn = document.getElementById('start-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const video = document.getElementById('myVideo');
    const typewriterText = document.getElementById('typewriter-text');

    const message = "Hola bonita... Se que nos pasamos matando, peleando por cualquier cosa, pero creeme el amor cada dia es mas, se que la distancia es fea y eso, pero yo se que tal vez no hoy, pero mañana si, cambiar ese presente que vivimos, y alejar esa distancia, me voy a converir en goku y me voy jajaj, Negra teamo, que mas te puedo decir, me alegras el dia, me haces reir, llorar, cojer rabia, pereo miranos aca seguimos y eso no es impedimento, Nose que mas decirte, Teamo mi ciela💗, Feliz dia de nose, del, hay se me ovlido, Feliz dia de San Valentin cosita💗";


    startBtn.addEventListener('click', () => {

        welcomeScreen.style.opacity = '0';
        
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            

            bgMusic.volume = 0.5;
            bgMusic.play().catch(e => console.log("Error audio:", e));


            typeWriter(message, 0);


            startRainingHearts();
        }, 800);
    });


    video.addEventListener('play', () => {
        console.log("Video iniciado: Pausando música de fondo...");
        bgMusic.pause();
    });


    video.addEventListener('pause', () => {
        console.log("Video pausado: Reanudando música...");

        if (bgMusic.paused) {
            bgMusic.play();
        }
    });


    video.addEventListener('ended', () => {
        console.log("Video terminado: Reanudando música...");
        bgMusic.play();
    });



    function typeWriter(text, i) {
        if (i < text.length) {
            typewriterText.innerHTML += text.charAt(i);
            setTimeout(() => typeWriter(text, i + 1), 50);
        }
    }


    function startRainingHearts() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = Math.random() > 0.5 ? '💗' : '🌸'; 
            
            heart.style.left = Math.random() * 100 + 'vw'; 
            heart.style.animationDuration = Math.random() * 2 + 3 + 's'; 
            heart.style.opacity = Math.random() * 0.5 + 0.5; 
            heart.style.fontSize = Math.random() * 20 + 20 + 'px'; 
            
            document.getElementById('hearts-container').appendChild(heart);


            setTimeout(() => { heart.remove(); }, 5000);
        }, 300);
    }
});