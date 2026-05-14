import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mascot } from "@/components/ui/Mascot";
import { BigButton } from "@/components/ui/BigButton";
import { useKidStore } from "@/store/kidStore";
import { useAuthStore } from "@/store/authStore";

export function Landing() {
  const nav = useNavigate();
  const activeKid = useKidStore((s) => s.activeKid);
  const profiles = useKidStore((s) => s.profiles);
  const user = useAuthStore((s) => s.user);
  const enabled = useAuthStore((s) => s.enabled);

  return (
    <div className="min-h-screen kz-grass relative overflow-hidden">
      {/* Parent button top-right */}
      <div className="absolute top-4 right-4 z-20 flex gap-2">
        {enabled && (
          <Link
            to={user ? "/orangtua" : "/orangtua/masuk"}
            className="kz-no-select bg-white border-2 border-bark/15 rounded-full px-4 py-2 shadow-chunky font-semibold text-bark text-sm hover:bg-cream"
          >
            👤 {user ? "Dashboard" : "Orang Tua"}
          </Link>
        )}
      </div>

      {/* floating bubbles */}
      <BgBubble className="left-[6%] top-[10%]" delay={0} color="#FFD23F" size={60} />
      <BgBubble className="right-[8%] top-[16%]" delay={0.5} color="#3FB8FF" size={80} />
      <BgBubble className="left-[12%] bottom-[18%]" delay={1} color="#7BD389" size={70} />
      <BgBubble className="right-[14%] bottom-[10%]" delay={1.5} color="#B388FF" size={90} />
      <BgBubble className="left-[40%] top-[6%]" delay={2} color="#FF6B6B" size={50} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-12 sm:pt-20 pb-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="inline-block bg-white/80 backdrop-blur border-2 border-bark/15 rounded-full px-4 py-1 shadow-chunky font-semibold text-bark text-sm mb-6"
        >
          Belajar Sambil Bermain · TK 4-6 Tahun
        </motion.div>

        <motion.h1
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, delay: 0.1 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl text-bark drop-shadow-[0_4px_0_rgba(0,0,0,0.12)]"
        >
          <span className="text-cherry">Kidz</span>
          <span className="text-sky">Zone</span>
        </motion.h1>

        <p className="mt-4 text-xl sm:text-2xl text-stone-700 font-semibold max-w-2xl">
          Petualangan seru di 4 pulau ajaib! Belajar huruf, angka, warna, dan dunia
          alam sambil bermain.
        </p>

        <div className="mt-10 flex justify-center w-full">
          <Mascot
            size="lg"
            pose="wave"
            message={
              activeKid
                ? `Hai, ${activeKid.name}! Yuk lanjut main!`
                : profiles.length > 0
                  ? "Selamat datang kembali! Pilih siapa yang akan main ya."
                  : "Hai, aku Kio! Mau jadi temanku?"
            }
          />
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
          {activeKid ? (
            <>
              <BigButton size="xl" onClick={() => nav("/peta")} variant="primary">
                Lanjut Main
              </BigButton>
              <BigButton size="lg" variant="ghost" onClick={() => nav("/profil")}>
                Ganti Profil
              </BigButton>
            </>
          ) : (
            <BigButton size="xl" onClick={() => nav("/profil")} variant="primary">
              {profiles.length > 0 ? "Pilih Profil" : "Mulai Belajar"}
            </BigButton>
          )}
        </div>

        <FeatureRow />
      </div>

      <footer className="relative z-10 text-center text-sm text-stone-600 pb-6 space-x-3">
        <span>Dibuat dengan ❤ untuk anak-anak ceria.</span>
        <Link to="/profil" className="underline">
          Profil
        </Link>
        {enabled && (
          <Link to={user ? "/orangtua" : "/orangtua/masuk"} className="underline">
            Orang Tua
          </Link>
        )}
      </footer>
    </div>
  );
}

function FeatureRow() {
  const items = [
    { emoji: "🔤", title: "Huruf", color: "bg-cherry/15 text-cherry" },
    { emoji: "🔢", title: "Angka", color: "bg-sky/15 text-sky" },
    { emoji: "🎨", title: "Warna", color: "bg-lavender/15 text-lavender" },
    { emoji: "🌿", title: "Sains", color: "bg-grass/15 text-grass" },
  ];
  return (
    <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 w-full max-w-2xl">
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 + i * 0.1 }}
          className={`bg-white/90 border-2 border-bark/15 rounded-3xl p-4 shadow-chunky`}
        >
          <div className="text-4xl">{it.emoji}</div>
          <div className="mt-2 font-display text-lg text-bark">{it.title}</div>
        </motion.div>
      ))}
    </div>
  );
}

function BgBubble({
  className,
  size,
  color,
  delay,
}: {
  className?: string;
  size: number;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.55 }}
      transition={{ delay }}
      className={`absolute rounded-full blur-md ${className ?? ""}`}
      style={{
        width: size,
        height: size,
        background: color,
        animation: `float 6s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}
