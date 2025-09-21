import { create } from 'zustand';
import api from '../lib/api';

export const useOrders = create((set)=>({
  orders: [],
  async fetch(date){
    const res = await api.get('/orders', { params: { date } });
    set({ orders: res.data });
  }
}));
