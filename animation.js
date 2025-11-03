// animation.js
// Handles frame-by-frame drawing and playback

const canvas = document.getElementById("memoryCanvas");
const ctx = canvas.getContext("2d");

let animationSteps = [];
let currentStep = 0;
let isPlaying = false;
let animationSpeed = 1;
let animationInterval;

// Prepare all steps for animation (one process allocation at a time)
function prepareAnimation(blocks, processes, allocationSequence) {
  animationSteps = [];
  const tempBlocks = [...blocks];

  for (let i = 0; i < processes.length; i++) {
    const step = {
      blocks: [...tempBlocks],
      processSizes: [...processes],
      allocation: Array(i + 1).fill(-1)
    };
    for (let j = 0; j <= i; j++) {
      step.allocation[j] = allocationSequence[j];
    }
    animationSteps.push(step);
    if (allocationSequence[i] !== -1) {
      tempBlocks[allocationSequence[i]] -= processes[i];
    }
  }
  currentStep = 0;
  drawStep(0);
  updateTimeline();
}

function drawStep(stepIndex) {
  const step = animationSteps[stepIndex];
  if (!step) {
    // clear UI if nothing to draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById("timeLabel").textContent = `Step: 0`;
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const blockHeight = 60;
  const spacing = 15;

  // Draw memory blocks
  step.blocks.forEach((size, i) => {
    const y = i * (blockHeight + spacing) + 40;
    ctx.strokeStyle = "#000";
    ctx.strokeRect(100, y, 400, blockHeight);
    ctx.font = "14px sans-serif";
    ctx.fillStyle = "#000";
    ctx.fillText(`Block ${i + 1} (${size} KB left)`, 520, y + 35);
  });

  // Draw process allocations up to current step
  step.processSizes.forEach((pSize, i) => {
    const allocIdx = step.allocation[i];
    if (allocIdx === undefined) return;
    const color = allocIdx === -1 ? "#ff6961" : "#77dd77";
    const y = allocIdx !== -1 ? allocIdx * (blockHeight + spacing) + 40 : 420;

    ctx.fillStyle = color;
    if (allocIdx !== -1) {
      ctx.fillRect(100, y, (pSize / 600) * 400, blockHeight);
    }

    ctx.fillStyle = "#000";
    ctx.fillText(
      `P${i + 1} (${pSize} KB) ${allocIdx === -1 ? "Not Allocated" : ""}`,
      110,
      y + 35
    );
  });

  document.getElementById("timeLabel").textContent = `Step: ${stepIndex + 1}`;
}

// Timeline slider setup
function updateTimeline() {
  const slider = document.getElementById("timeSlider");
  slider.max = Math.max(animationSteps.length - 1, 0);
  slider.value = 0;
}

// Play the animation
function playAnimation() {
  if (isPlaying || animationSteps.length === 0) return;
  isPlaying = true;
  animationInterval = setInterval(() => {
    if (currentStep < animationSteps.length - 1) {
      currentStep++;
      drawStep(currentStep);
      document.getElementById("timeSlider").value = currentStep;
    } else {
      pauseAnimation();
    }
  }, 1000 / animationSpeed);
}

// Pause the animation
function pauseAnimation() {
  isPlaying = false;
  clearInterval(animationInterval);
}

// Step forward manually
function stepForward() {
  if (currentStep < animationSteps.length - 1) {
    currentStep++;
    drawStep(currentStep);
    document.getElementById("timeSlider").value = currentStep;
  }
}

// Jump to timeline step
document.getElementById("timeSlider").addEventListener("input", (e) => {
  currentStep = parseInt(e.target.value, 10);
  drawStep(currentStep);
});

// Speed control
document.getElementById("speedRange").addEventListener("input", (e) => {
  animationSpeed = parseFloat(e.target.value);
  if (isPlaying) {
    pauseAnimation();
    playAnimation();
  }
});

// Hook up buttons
document.getElementById("playBtn").addEventListener("click", playAnimation);
document.getElementById("pauseBtn").addEventListener("click", pauseAnimation);
document.getElementById("stepBtn").addEventListener("click", stepForward);

// Reset animation/canvas state
function resetAnimation() {
  pauseAnimation();
  animationSteps = [];
  currentStep = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const slider = document.getElementById("timeSlider");
  slider.value = 0;
  slider.max = 0;
  document.getElementById("timeLabel").textContent = "Step: 0";
}

// Export screenshot
document.getElementById("exportImg").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "memory-visualization.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

// Export trace (animation steps)
document.getElementById("exportTrace").addEventListener("click", () => {
  const payload = {
    steps: animationSteps
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "allocation-trace.json";
  a.click();
  URL.revokeObjectURL(url);
});

// Expose reset for main.js
window.resetAnimation = resetAnimation;