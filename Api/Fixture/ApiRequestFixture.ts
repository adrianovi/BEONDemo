import { test as base } from "@playwright/test"
import { BookingRequest } from "../Requests/BookingRequests"
import { defaultContext } from "../Context/Default";

type ApiFixture = {
    bookingRequest: BookingRequest;
}

export const test = base.extend<ApiFixture>({
    bookingRequest: async ({}, use) => {
        const context = await defaultContext();
        const bookingRequests = new BookingRequest(context);
        await use(bookingRequests);
    }
});