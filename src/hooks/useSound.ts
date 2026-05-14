import { useCallback } from "react";
import { SoundManager } from "@/lib/sound";

export function useSound() {
  const play = useCallback((key: Parameters<typeof SoundManager.play>[0]) => {
    SoundManager.play(key);
  }, []);
  return { play, toggleMute: SoundManager.toggleMute, isMuted: SoundManager.isMuted };
}
