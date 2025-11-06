
import axios from "axios";

export const objectAxios = {
  get: () => {
    return axios.create({
      baseURL: "https://api-graph.tests.grupoapok.com/",
      headers: {
        "content-type": "application/json",
        Accept: "application/json",
      },
    });
  },
};
