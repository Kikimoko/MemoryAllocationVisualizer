
function firstFit(blocks, processes) {
  const allocation = Array(processes.length).fill(-1);

  for (let i = 0; i < processes.length; i++) {
    for (let j = 0; j < blocks.length; j++) {
      if (blocks[j] >= processes[i]) {
        allocation[i] = j;
        blocks[j] -= processes[i];
        break;
      }
    }
  }
  return allocation;
}

function bestFit(blocks, processes) {
  const allocation = Array(processes.length).fill(-1);

  for (let i = 0; i < processes.length; i++) {
    let bestIdx = -1;
    for (let j = 0; j < blocks.length; j++) {
      if (blocks[j] >= processes[i]) {
        if (bestIdx === -1 || blocks[j] < blocks[bestIdx]) bestIdx = j;
      }
    }
    if (bestIdx !== -1) {
      allocation[i] = bestIdx;
      blocks[bestIdx] -= processes[i];
    }
  }
  return allocation;
}

function worstFit(blocks, processes) {
  const allocation = Array(processes.length).fill(-1);

  for (let i = 0; i < processes.length; i++) {
    let worstIdx = -1;
    for (let j = 0; j < blocks.length; j++) {
      if (blocks[j] >= processes[i]) {
        if (worstIdx === -1 || blocks[j] > blocks[worstIdx]) worstIdx = j;
      }
    }
    if (worstIdx !== -1) {
      allocation[i] = worstIdx;
      blocks[worstIdx] -= processes[i];
    }
  }
  return allocation;
}
