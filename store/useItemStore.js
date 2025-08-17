import { create } from "zustand";
import axios from "axios";

const useItemsStore = create((set, get) => ({
  items: [],
  loading: false,
  creating: false,

  fetchItems: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("/api/items");
      set({ items: res.data.items });
    } catch (err) {
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },

  addItem: async (data) => {
    if (!data.title) {
      alert("Title is required!");
      return;
    }
    set({ creating: true });
    try {
      const tempId = Date.now();
      set((state) => ({
        items: [
          {
            id: tempId,
            title: data.title,
            description: data.description || "No description",
            image: data.image || "",
          },
          ...state.items,
        ],
      }));

      const res = await axios.post("/api/items", data);
      set((state) => ({
        items: state.items.map((i) => (i.id === tempId ? res.data.item : i)),
      }));
    } catch (err) {
      console.error(err);
    } finally {
      set({ creating: false });
    }
  },

  deleteItem: async (id) => {
    const snapshot = get().items;
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    }));
    try {
      await axios.delete(`/api/items?id=${id}`);
    } catch (err) {
      console.error(err);
      set({ items: snapshot });
    }
  },
}));

export default useItemsStore;
