
#  Memory Allocation Strategies Visualizer

An interactive, web-based simulation tool that visualizes **Operating System memory allocation strategies** — **First Fit**, **Best Fit**, and **Worst Fit** — through real-time animated demonstrations.  
Built entirely using **HTML5, CSS3, JavaScript (ES6)**, and the **Canvas API**, this standalone project runs locally in any modern browser with **no server dependencies**.

---

##  Overview
This project helps students understand how operating systems manage memory allocation for processes using different strategies.  
The tool accepts user-defined input parameters (memory blocks and process sizes), then visualizes how each process is allocated in real-time through color-coded animations and detailed statistics.

---

##  Technology Stack
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Graphics:** HTML5 Canvas API
- **Execution:** Fully client-side (no backend or frameworks)
- **Compatibility:** Works on all major browsers (Chrome, Firefox, Safari, Edge)
- **Platform Support:** Windows, macOS, Linux

---

##  Features

### Interactive Input Interface
- User inputs:
  - Number of memory blocks
  - Memory block sizes (comma-separated)
  - Process memory requirements (comma-separated)
- Choose between:
  - First Fit  
  - Best Fit  
  - Worst Fit  
- Validation for correct numeric input

###  Step-by-Step Animation
- Real-time visualization of allocation steps using the Canvas API
- **Play / Pause / Step** buttons for controlled learning
- Adjustable animation speed (0.5x – 3x)
- Interactive timeline slider to jump between steps

###  Visual Representation
- Memory blocks shown as bars on a graphical canvas
- **Color-coded representation**:
  - 🟩 Allocated Block
  - 🟥 Free Block
  - 🟦 Active Block under comparison

### Allocation Results
- Detailed results table displaying:
  - Process ID  
  - Memory required  
  - Allocated block (or “Not Allocated”)
- Real-time statistics:
  - Total blocks
  - Total processes
  - Successful allocations
  - Failed allocations

### Export Features
- **Export Screenshot:** Save the canvas view as an image
- **Export Trace:** Save step-by-step allocation logs

###  Additional Highlights
- 100% offline functionality (no internet or backend required)
- Responsive and educational layout
- Designed for clarity, learning, and experimentation
