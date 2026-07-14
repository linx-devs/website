const container = document.getElementById("particles");

let numberOfParticles = 30;

for(let i=0; i<numberOfParticles; i++){

    const particle = document.createElement("div");

    particle.classList.add("particle");

    const size = Math.random() * 4 + 2;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.top = Math.random() * window.innerHeight + "px";

    particle.speed = Math.random() * 0.5 + 0.2;

    container.appendChild(particle);
}

const particles = document.querySelectorAll(".particle");

function animate(){

    particles.forEach(particle=>{

        let y = parseFloat(particle.style.top);

        y -= particle.speed;

        if(y < -10){
            y = window.innerHeight + 10;
            particle.style.left = Math.random()*window.innerWidth + "px";
        }

        particle.style.top = y + "px";
    });

    requestAnimationFrame(animate);
}

animate();