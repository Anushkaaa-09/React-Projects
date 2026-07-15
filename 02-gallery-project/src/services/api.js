import axios from "axios";

const API = axios.create({
    baseURL: "https://picsum.photos/v2",
});

export const getImages = (page) => {
    return API.get(`/list?page=${page}&limit=10`);
};