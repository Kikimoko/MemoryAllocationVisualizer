// main.js

const DEFAULT_BLOCKS = [100, 500, 200, 300, 600];
const DEFAULT_PROCESSES = [212, 417, 112, 426];

document.addEventListener("DOMContentLoaded", () => {
  // Pre-fill defaults if fields are empty (first load or after hard reset)
  const blockEl = document.getElementById("blockSizes");
  const procEl = document.getElementById("processSizes");
  const numEl = document.getElementById("numBlocks");

  if (!blockEl.value.trim()) blockEl.value = DEFAULT_BLOCKS.join(", ");
  if (!procEl.value.trim()) procEl.value = DEFAULT_PROCESSES.join(", ");
  numEl.value = parseInt(blockEl.value.split(",").filter(Boolean).length, 10) || DEFAULT_BLOCKS.length;

  // Hook presets
  document.getElementById("loadPreset").addEventListener("click", () => {
    const preset = document.getElementById("preset").value;
    let blocks = DEFAULT_BLOCKS.slice();
    let procs = DEFAULT_PROCESSES.slice();

    if (preset === "fragmented") {
      blocks = [100, 200, 50, 400];
      procs = [180, 90, 350, 70];
    } else if (preset === "tight") {
      blocks = [120, 130, 140, 150];
      procs = [120, 130, 140, 150, 10];
    }

    blockEl.value = blocks.join(", ");
    procEl.value = procs.join(", ");
    numEl.value = blocks.length;
  });
});

// Run simulation on click
document.getElementById("runBtn").addEventListener("click", () => {
  const { blockSizes, processSizes } = readInputsOrDefaults();

  const strategy = document.getElementById("strategy").value;

  // Choose algorithm
  let allocation;
  const blocksCopy = [...blockSizes];
  if (strategy === "first") {
    allocation = firstFit(blocksCopy, processSizes);
  } else if (strategy === "best") {
    allocation = bestFit(blocksCopy, processSizes);
  } else {
    allocation = worstFit(blocksCopy, processSizes);
  }

  // Prepare animation frames and update results
  prepareAnimation(blockSizes, processSizes, allocation);
  updateResults(blockSizes, processSizes, allocation);
});

// Reset everything
document.getElementById("resetBtn").addEventListener("click", () => {
  resetAnimation();

  // Restore default inputs for convenience
  document.getElementById("blockSizes").value = DEFAULT_BLOCKS.join(", ");
  document.getElementById("processSizes").value = DEFAULT_PROCESSES.join(", ");
  document.getElementById("numBlocks").value = DEFAULT_BLOCKS.length;

  // Clear results table and stats
  const tbody = document.querySelector("#resultTable tbody");
  tbody.innerHTML = "";

  document.getElementById("statBlocks").textContent = "0";
  document.getElementById("statProcs").textContent = "0";
  document.getElementById("statAllocated").textContent = "0";
  document.getElementById("statFailed").textContent = "0";
});

// Read inputs; if missing/invalid, fall back to defaults and reflect them in the UI
function readInputsOrDefaults() {
  const blockEl = document.getElementById("blockSizes");
  const procEl = document.getElementById("processSizes");
  const numEl = document.getElementById("numBlocks");

  let blocks = blockEl.value
    .split(",")
    .map(v => parseInt(v.trim(), 10))
    .filter(v => Number.isFinite(v) && v >= 0);

  let procs = procEl.value
    .split(",")
    .map(v => parseInt(v.trim(), 10))
    .filter(v => Number.isFinite(v) && v >= 0);

  if (blocks.length === 0) {
    blocks = DEFAULT_BLOCKS.slice();
    blockEl.value = blocks.join(", ");
  }
  if (procs.length === 0) {
    procs = DEFAULT_PROCESSES.slice();
    procEl.value = procs.join(", ");
  }

  // Keep number of blocks in sync with block sizes
  numEl.value = blocks.length;

  return { blockSizes: blocks, processSizes: procs };
}

// Populate results table and stats
function updateResults(blockSizes, processSizes, allocation) {
  const tbody = document.querySelector("#resultTable tbody");
  tbody.innerHTML = "";

  let success = 0;

  processSizes.forEach((pSize, i) => {
    const allocIdx = allocation[i];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>P${i + 1}</td>
      <td>${pSize}</td>
      <td>${allocIdx !== -1 ? "Block " + (allocIdx + 1) : "Not Allocated"}</td>
    `;
    tbody.appendChild(tr);
    if (allocIdx !== -1) success++;
  });

  document.getElementById("statBlocks").textContent = String(blockSizes.length);
  document.getElementById("statProcs").textContent = String(processSizes.length);
  document.getElementById("statAllocated").textContent = String(success);
  document.getElementById("statFailed").textContent = String(processSizes.length - success);
}