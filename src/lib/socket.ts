import { io, type Socket } from "socket.io-client";
import dotenv from "dotenv";

dotenv.config();

const BACKEND_URL: string = process.env.BACKEND_URL || "http://localhost:3000";

export const socket: Socket = io(BACKEND_URL);
