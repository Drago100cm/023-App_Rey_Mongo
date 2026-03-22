import api from "../../../api/config";
import { User } from "../models/user.model";

export const userService = {
  getAll: async () => {
    const { data } = await api.get("/users");
    return data;
  },

  /*
  getById: async (id) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  create: async (usuario) => {
    const { data } = await api.post("/users", usuario);
    return data;
  },

  update: async (id, usuario) => {
    const { data } = await api.put(`/users/${id}`, usuario);
    return data;
  },

  delete: async (id) => {
    await api.delete(`/users/${id}`);
  }
  */
};