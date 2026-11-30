import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";
import { firebaseConfig } from "./firebaseConfig.js";

export const estaConfigurado = firebaseConfig.apiKey !== "TU_API_KEY";

export const db = getFirestore(initializeApp(firebaseConfig));
