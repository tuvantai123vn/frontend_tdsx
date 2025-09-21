import { io } from 'socket.io-client'
export const chat = io((import.meta.env.VITE_API_BASE as string).replace('/api','') + '/chat', { autoConnect: true })
