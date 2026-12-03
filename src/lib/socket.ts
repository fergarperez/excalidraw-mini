import { io, type Socket } from "socket.io-client";

const BACKEND_URL: string =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

export const socket: Socket = io(BACKEND_URL);
