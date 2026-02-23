// src/sockets/socket.js
import { io } from "socket.io-client";

const URL = import.meta.env.VITE_BACKEND;

// Create a singleton socket instance
const socket = io(URL, {
  autoConnect: true,
  withCredentials: true,
  transports: ["websocket"],
});
console.log(URL)
export default socket;
