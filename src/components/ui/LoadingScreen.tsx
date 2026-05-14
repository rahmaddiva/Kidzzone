import { motion } from "framer-motion";

interface LoadingScreenProps {
  message?: string;
  fullscreen?: boolean;
}

export function LoadingScreen({ message = "Sedang memuat...", fullscreen = true }: LoadingScreenProps) {
  return (
    <div
      className={
        fullscreen
          ? "min-h-screen kz-grass flex items-center justify-center"
          : "py-12 flex items-center justify-center"
      }
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
          className="w-16 h-16 rounded-full border-4 border-sun border-t-transparent shadow-chunky"
        />
        <div className="font-display text-bark text-lg">{message}</div>
      </div>
    </div>
  );
}
