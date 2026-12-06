
const canvas = document.getElementById("face");
const ctx = canvas.getContext("2d");

function drawUzi() {
    ctx.clearRect(0, 0, 256, 256);
    ctx.save();
    ctx.fillStyle = "#171621";
    ctx.shadowColor = "#a855f7";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.ellipse(128, 122, 112, 105, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    function drawEye(x, y, width, height) {
        ctx.save();
        ctx.shadowColor = "#c084fc";
        ctx.shadowBlur = 15;
        ctx.fillStyle = "#c084fc";
        ctx.beginPath();
        ctx.ellipse(x, y, width, height, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#21152f";
        ctx.beginPath();
        ctx.ellipse(x, y, width * 0.25, height * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    drawEye(83, 105, 25, 35);
    drawEye(173, 105, 25, 35);
    ctx.strokeStyle = "#c084fc";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(110, 180);
    ctx.quadraticCurveTo(128, 187, 146, 180);
    ctx.stroke();
}
drawUzi();
