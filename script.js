const profile =
document.querySelector(".profile-container");

document.addEventListener("mousemove", e=>{

    let x =
    (window.innerWidth/2 - e.pageX)/25;

    let y =
    (window.innerHeight/2 - e.pageY)/25;

    profile.style.transform =
    `rotateY(${x}deg)
     rotateX(${-y}deg)`;
});

const canvas =
document.getElementById("particles");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const dots=[];

for(let i=0;i<300;i++){

    dots.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,

        dx:(Math.random()-0.5)*0.4,
        dy:(Math.random()-0.5)*0.4,

        size:Math.random()*2,

        color:[
            "#bb66ff",
            "#ff55ff",
            "#66ccff",
            "#ff4444",
            "#44ff88"
        ][Math.floor(Math.random()*5)]

    });
}

function animate(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    dots.forEach(dot=>{

        ctx.beginPath();

        ctx.arc(
            dot.x,
            dot.y,
            dot.size,
            0,
            Math.PI*2
        );

        ctx.fillStyle=dot.color;
        ctx.globalAlpha=0.4;
        ctx.fill();

        dot.x+=dot.dx;
        dot.y+=dot.dy;

        if(dot.x<0 || dot.x>canvas.width)
            dot.dx*=-1;

        if(dot.y<0 || dot.y>canvas.height)
            dot.dy*=-1;
    });

    requestAnimationFrame(animate);
}

animate();