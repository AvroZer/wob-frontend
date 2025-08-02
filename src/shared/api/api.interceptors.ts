import axios, { type CreateAxiosDefaults } from "axios";
import { SERVER_URL } from "../constants";
import { getContentType } from "./api.helper";

const options: CreateAxiosDefaults = {
	baseURL: SERVER_URL,
	headers: getContentType(),
	withCredentials: true,
};

const api = axios.create(options);

export { api };
