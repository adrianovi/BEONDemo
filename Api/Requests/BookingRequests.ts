import {APIRequestContext, APIResponse } from "@playwright/test";
import { apiAuthEndpoint, booking, bookingById } from "../Utils/UrlEndpoints";
import { Booking } from "../Types/BookingType";

export class BookingRequest {
    constructor(public context: APIRequestContext) {
    }

    async getAuthToken(): Promise<APIResponse> {
        const payload = {
            "username" : "admin",
            "password" : "password123"
        }

        return await this.context.post(apiAuthEndpoint, {data: payload});
    }

    async postBooking(bookingPayload: Booking): Promise<APIResponse> {
        return await this.context.post(booking, {data: bookingPayload});
    }

    async getBookingById(id: string): Promise<APIResponse> {
        return await this.context.get(bookingById(id));
    }

    async deleteBooking(id: string, authToken: string): Promise<APIResponse> {
        return await this.context.delete(bookingById(id), { headers: {
            Cookie: `token=${authToken}`,
        },
    });
    }
}