import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: {
    list: [],
  },
  reducers: {
    addNotification: (state, action) => {
      state.list.unshift({
        id: Date.now(),
        message: action.payload.message,
        data: action.payload.data,
        read: false,
      });
    },
    markAsRead: (state, action) => {
      state.list = state.list.map((n) =>
        n.id === action.payload ? { ...n, read: true } : n
      );
    },
  },
});

export const { addNotification, markAsRead } = notificationSlice.actions;
export default notificationSlice.reducer;
