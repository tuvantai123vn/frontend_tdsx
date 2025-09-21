import { create } from 'zustand';
import api from '../lib/api';

export const useAuth = create((set)=>({
  role: 'guest',
  async login(username, password){
    const res = await api.post('/auth/login', { username, password });
    const { token, role, username:un } = res.data;
    localStorage.setItem('token', token);
    set({ token, role, username: un });
  },
  logout(){ localStorage.removeItem('token'); set({ token: undefined, role:'guest', username: undefined }); }
}));
