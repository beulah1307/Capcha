let generatedCaptcha = "";

function generateCaptcha() {
  const canvas = document.getElementById("captcha");
  const ctx = canvas.getContext("2d");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  generatedCaptcha = "";

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Add noise lines
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = "#ccc";
    ctx.beginPath();
    ctx.moveTo(Math.random() * 200, Math.random() * 50);
    ctx.lineTo(Math.random() * 200, Math.random() * 50);
    ctx.stroke();
  }

  ctx.font = "30px Arial";
  for (let i = 0; i < 6; i++) {
    const char = chars.charAt(Math.floor(Math.random() * chars.length));
    generatedCaptcha += char;
    ctx.fillStyle = `rgb(${Math.random()*100+100},${Math.random()*100},${Math.random()*100})`;
    ctx.fillText(char, 25 + i * 25, 35 + Math.random() * 5);
  }
}

function validateCaptcha() {
  const userInput = document.getElementById("captchaInput").value;
  const result = document.getElementById("result");

  if (userInput === generatedCaptcha) {
    result.style.color = "green";
    result.textContent = "CAPTCHA Verified Successfully!";
  } else {
    result.style.color = "red";
    result.textContent = "Incorrect CAPTCHA. Please try again.";
    generateCaptcha(); // Refresh CAPTCHA on failure
  }
}

window.onload = generateCaptcha;
