function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    const snowflakeTypes = ['❄', '❅', '❆', '✻', '✼'];
    snowflake.innerHTML = snowflakeTypes[Math.floor(Math.random() * snowflakeTypes.length)];
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
    snowflake.style.opacity = Math.random() * 0.5 + 0.5;
    snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
    snowflake.style.animationDelay = Math.random() * 2 + 's';
    document.body.appendChild(snowflake);
    
    setTimeout(() => {
        snowflake.remove();
    }, 5000);
}

for (let i = 0; i < 40; i++) {
    setTimeout(() => {
        createSnowflake();
    }, i * 150);
}

setInterval(createSnowflake, 250);

function addMoreSnow() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createSnowflake();
        }, i * 80);
    }
}

function addMoreLights() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            addRandomLight();
        }, i * 200);
    }
}

function addMoreOrnaments() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            addRandomOrnament();
        }, i * 200);
    }
}

function addRandomOrnament() {
    const colors = ['red', 'blue', 'yellow', 'purple', 'orange', 'pink'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const ornament = document.createElement('div');
    ornament.className = `ornament ${color}`;
    ornament.style.top = (Math.random() * 60 + 20) + '%';
    ornament.style.left = (Math.random() * 30 + 40) + '%';
    ornament.style.animationDelay = Math.random() * 2 + 's';
    document.querySelector('.tree').appendChild(ornament);
    const ornaments = document.querySelectorAll('.ornament');
    if (ornaments.length > 20) {
        ornaments[0].remove();
    }
}

setInterval(addRandomOrnament, 4000);

function addRandomLight() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff8800'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const light = document.createElement('div');
    light.className = 'light';
    light.style.top = (Math.random() * 60 + 20) + '%';
    light.style.left = (Math.random() * 30 + 40) + '%';
    light.style.background = color;
    light.style.color = color;
    light.style.animationDelay = Math.random() * 2 + 's';
    document.querySelector('.tree').appendChild(light);
    
    const lights = document.querySelectorAll('.light');
    if (lights.length > 15) {
        lights[0].remove();
    }
}

setInterval(addRandomLight, 5000);

document.querySelector('.tree').addEventListener('click', function(e) {
    if (e.target.classList.contains('ornament') || e.target.classList.contains('light')) {
        return;
    }
    
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.left = e.offsetX + 'px';
    sparkle.style.top = e.offsetY + 'px';
    sparkle.style.width = '20px';
    sparkle.style.height = '20px';
    sparkle.style.borderRadius = '50%';
    sparkle.style.background = 'radial-gradient(circle, #fff, transparent)';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = 'sparkleClick 0.6s ease-out forwards';
    sparkle.style.zIndex = '1000';
    this.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 600);
});

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    
    const treeContainer = document.querySelector('.tree-container');
    treeContainer.style.transform = `perspective(1000px) rotateY(${mouseX * 5}deg) rotateX(${-mouseY * 5}deg)`;
});

const title = document.querySelector('.title');
setInterval(() => {
    title.style.transform = `scale(${1 + Math.sin(Date.now() / 1000) * 0.1})`;
}, 50);

function createStarBg() {
    const star = document.createElement('div');
    star.className = 'star-bg';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (Math.random() * 2 + 2) + 's';
    document.body.appendChild(star);
}

for (let i = 0; i < 50; i++) {
    createStarBg();
}

