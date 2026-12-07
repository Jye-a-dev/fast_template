import "@/styles/main.css";
import { env } from "@/config/env";
import "@/app/app-root";

if (env.DEV) {
  console.info(`[FAST] Bootstrapped in ${env.MODE} mode (${env.VITE_APP_URL})`);
}
