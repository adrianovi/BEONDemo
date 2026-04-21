import { request } from "@playwright/test";
import { baseURL } from "../Utils/UrlEndpoints";

export const defaultContext = async () => {
    return await request.newContext({
        baseURL: baseURL
    });
};