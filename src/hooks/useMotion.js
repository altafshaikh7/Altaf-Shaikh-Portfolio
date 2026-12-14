import { useContext } from "react";
import MotionContext from "../context/MotionContext";

export function useMotion() {
  const motion = useContext(MotionContext);
  if (!motion) {
    throw new Error("useMotion must be used within MotionProvider");
  }
  return motion;
}
