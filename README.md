
<div align="center">
  <img width="1200" height="475" alt="Kinetic Cube Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Kinetic Cube: Hand-Tracked GPU Particles

**A high-performance 3D particle system interactive experience using Three.js and MediaPipe hand tracking.**

Control 15,000+ glowing GPU-accelerated particles inside a kinetic cube using your right hand. Rotate, zoom, and lock the cube with natural gestures. Powered by React, Three.js, and MediaPipe Hands.

---

## 🚀 Features

- Real-time hand tracking (MediaPipe) with webcam
- GPU-accelerated 3D particles (Three.js, custom shaders)
- Intuitive right-hand gesture controls:
  - **Rotate**: Move your right index finger
  - **Zoom**: Open/close your palm
  - **Lock**: Pinch thumb and index to freeze rotation
- Toggle between contained and free-drift particle modes
- Modern UI overlay with live webcam and gesture guide

---

## 🖥️ Live Demo

[View in AI Studio](https://ai.studio/apps/drive/1rGvNT4yznEzSM6iIEN-Qq8N7584hUvUd)

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- A webcam

### Local Setup

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Set up Gemini API key:**
   - Create a `.env.local` file in the project root.
   - Add your Gemini API key:
     ```env
     GEMINI_API_KEY=your_key_here
     ```
3. **Run the development server:**
   ```sh
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).

---

## ✋ Hand Gesture Controls

| Gesture         | Action                        |
|-----------------|-------------------------------|
| Move Index      | Rotate Cube                   |
| Palm Open       | Push Out (Zoom Out)           |
| Palm Closed     | Pull In (Zoom In)             |
| Pinch (Thumb+Index) | Lock/Unlock Rotation      |

> **Tip:** Only the right hand is used for control. Make sure your hand is visible in the webcam overlay.

---

## 🧩 Project Structure

- `components/` — React components (Cube, Particles, Overlay, HandVisualizer)
- `hooks/useHandTracking.ts` — MediaPipe hand tracking logic
- `constants.tsx` — App constants (particle count, thresholds, theme)
- `App.tsx` — Main app entry

---

## 📸 Permissions

This app requires access to your webcam for hand tracking. Grant camera permission when prompted.

---

## 📄 License

MIT. See [LICENSE](LICENSE) for details.
