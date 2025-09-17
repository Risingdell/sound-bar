import { useState, useRef } from "react";
import Box from "./Box";
import Audio from "./Audio";

export default function Canvas() {
  const [shape, setShape] = useState({ x: 0, y: 0, color: "orange" });
  const audioRef = useRef(null);
  const containerHeight = window.innerHeight;

  function handleMove(dx, dy) {
    setShape(prev => {
      const newX = prev.x + dx;
      const newY = Math.max(0, Math.min(containerHeight, prev.y + dy));

      const volume = 1 - newY / containerHeight;
      if (audioRef.current) audioRef.current.setVolume(volume);

      return { ...prev, x: newX, y: newY };
    });
  }

  function handleColorChange(e) {
    setShape(prev => ({ ...prev, color: e.target.value }));
  }

  return (
    <>
      <select value={shape.color} onChange={handleColorChange}>
        <option value="orange">orange</option>
        <option value="lightpink">lightpink</option>
        <option value="aliceblue">aliceblue</option>
      </select>

      <Audio ref={audioRef} />

      <Box color={shape.color} position={{ x: shape.x, y: shape.y }} onMove={handleMove}>
        Drag me!
      </Box>
    </>
  );
}
