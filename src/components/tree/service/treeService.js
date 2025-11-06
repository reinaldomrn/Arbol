import { objectAxios } from "../../../shared/objectAxios.js";

const command = objectAxios.get();

export const treeService = {
  getLanguage: async () => {
    try {
      const response = await command.get("api/locales");
      return response;
    } catch (error) {
      throw error;
    }
  },
  getNodes: async (parent = null) => {
    try {
      const params = parent ? { params: { parent } } : null;
      const response = await command.get("api/nodes", params);
      return response;
    } catch (error) {
      throw error;
    }
  },
  getNodeById: async (idNode, locale = "en_US") => {
    try {
      const response = await command.get(`api/node/${idNode}`, {
        params: {
          locale,
        },
      });
      return response;
    } catch (error) {
      throw error;
    }
  },
  addNode: async (payload) => {
    try {
      const response = await command.post(`api/node`, payload);
      return response;
    } catch (error) {
      throw error;
    }
  },
  deleteNode: async (idNode) => {
    try {
      const response = await command.delete(`api/node/${idNode}`);
      return response;
    } catch (error) {
      throw error;
    }
  },
};
