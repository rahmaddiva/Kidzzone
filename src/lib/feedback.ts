import { getFirebaseAuth, getFirebaseDb } from "@/lib/firebase";
import type {
  AgeGroup,
  FeedbackCategory,
  FeedbackContext,
  GameId,
} from "@/types";

const APP_VERSION = "1.0.0";

interface SubmitFeedbackInput {
  category: FeedbackCategory;
  rating: number; // 1-5
  message: string;
  context?: Partial<FeedbackContext>;
  kidsCount?: number;
  ageGroup?: AgeGroup;
  gameId?: GameId;
}

export async function submitFeedback(input: SubmitFeedbackInput): Promise<void> {
  const auth = await getFirebaseAuth();
  const db = await getFirebaseDb();
  if (!auth || !db) {
    throw new Error("Layanan belum siap. Coba lagi sebentar.");
  }
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Silakan login dulu untuk mengirim masukan.");
  }

  const message = input.message.trim();
  if (message.length < 5) throw new Error("Pesan terlalu pendek, minimal 5 karakter.");
  if (message.length > 500) throw new Error("Pesan terlalu panjang, maksimal 500 karakter.");
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    throw new Error("Rating harus 1-5 bintang.");
  }

  const { addDoc, collection, serverTimestamp } = await import("firebase/firestore");

  const context: FeedbackContext = {
    route: typeof window !== "undefined" ? window.location.pathname : "/",
    ...(input.gameId ? { gameId: input.gameId } : {}),
    ...(input.ageGroup ? { ageGroup: input.ageGroup } : {}),
    ...(input.context ?? {}),
  };

  const metadata = {
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    viewport:
      typeof window !== "undefined"
        ? `${window.innerWidth}x${window.innerHeight}`
        : "",
    appVersion: APP_VERSION,
    language: typeof navigator !== "undefined" ? navigator.language : "id",
  };

  await addDoc(collection(db, "feedback"), {
    parentId: user.uid,
    email: user.email ?? null,
    displayName: user.displayName ?? null,
    category: input.category,
    rating: input.rating,
    message,
    context,
    metadata,
    kidsCount: input.kidsCount ?? 0,
    status: "new",
    createdAt: serverTimestamp(),
  });
}
