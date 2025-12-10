const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth - 400;
canvas.height = window.innerHeight - 40;

// Arrow
let arrow = {
    x: 80,
    y: canvas.height / 2,
    speed: 0,
    flying: false
};

// Target
let target = {
    x: canvas.width - 150,
    y: canvas.height / 2,
    r: 60,
    dy: 4,
    alive: true
};

let score = 0;

// Draw arrow
function drawArrow() {
    ctx.fillStyle = "brown";
    ctx.fillRect(arrow.x, arrow.y, 70, 6);

    ctx.fillStyle = "silver";
    ctx.beginPath();
    ctx.moveTo(arrow.x + 70, arrow.y - 5);
    ctx.lineTo(arrow.x + 110, arrow.y + 3);
    ctx.lineTo(arrow.x + 70, arrow.y + 12);
    ctx.fill();
}

// Draw target
function drawTarget() {
    if (!target.alive) return;

    ctx.beginPath();
    ctx.arc(target.x, target.y, target.r, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(target.x, target.y, target.r - 20, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(target.x, target.y, 18, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
}

function resetArrow() {
    arrow.x = 80;
    arrow.y = canvas.height / 2;
    arrow.speed = 0;
    arrow.flying = false;
}

function resetTarget() {
    target.alive = true;
    target.y = canvas.height / 2;
}

// ========================
// MAIN UPDATE LOOP
// ========================
function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // === TARGET MOVEMENT ===
    if (target.alive) {
        target.y += target.dy;
        if (target.y < target.r || target.y > canvas.height - target.r) {
            target.dy *= -1;
        }
    }

    // === GESTURE INPUT ===
    let g = window.lastGesture || "none";

    // Aim Up
    if (!arrow.flying && g === "up") {
        arrow.y -= 8;
        if (arrow.y < 20) arrow.y = 20;
    }

    // Aim Down
    if (!arrow.flying && g === "down") {
        arrow.y += 8;
        if (arrow.y > canvas.height - 20) arrow.y = canvas.height - 20;
    }

    // Shoot
    if (!arrow.flying && g === "right") {
        arrow.speed = 18;
        arrow.flying = true;
    }

    // === ARROW FLIGHT ===
    if (arrow.flying) {
        arrow.x += arrow.speed;

        // Check collision
        let dx = (arrow.x + 100) - target.x;
        let dy = arrow.y - target.y;
        let dist = Math.sqrt(dx*dx + dy*dy);

        if (dist < target.r && target.alive) {
            target.alive = false;
            score++;
            document.getElementById("scoreBox").innerText = "Score: " + score;

            setTimeout(() => {
                resetArrow();
                resetTarget();
            }, 800);
        }
    }

    // Missed → reset
    if (arrow.x > canvas.width + 200) {
        resetArrow();
    }

    drawArrow();
    drawTarget();

    requestAnimationFrame(update);
}

update();
