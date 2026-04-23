import { expect } from "@playwright/test"
import { test } from "../Api/Fixture/ApiRequestFixture";
import { Booking } from "../Api/Types/BookingType";

test.describe("CRUD test cases for booking",  async () => {
    test.describe.configure({ mode: 'serial' });
    let authToken: string;
    let createdBookingid: string;
    let createdBooking: Booking;

    test("Test Case 1 Generate an auth token", async ({ bookingRequest }) => {
        const response = await bookingRequest.getAuthToken();
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        expect(typeof responseBody.token).toBe("string");
        authToken = responseBody.token;
    });

    test("Test Case 2 Create Booking", async ({ bookingRequest }) => {
        const payload: Booking = {
            firstname: "Jim",
            lastname: "Brown",
            totalprice: 70,
            depositpaid: true,
            bookingdates: {
                checkin: "2018-01-01",
                checkout: "2018-02-01",
            },
            additionalneeds: "None"
        }

        const response = await bookingRequest.postBooking(payload);
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty("bookingid");
        createdBookingid = responseBody.bookingid;
        createdBooking = responseBody.booking;
    });

    test("Test Case 3 Read Booking", async ({ bookingRequest }) => {
        const response = await bookingRequest.getBookingById(createdBookingid);
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        expect(responseBody).toEqual(createdBooking);
    });

    test("Test Case 5 Delete Booking", async ({ bookingRequest }) => {
        const response = await bookingRequest.deleteBooking(createdBookingid, authToken);
        expect(response.status()).toBe(201); //This is a bug, it should be 204 No Content.
        const response404 = await bookingRequest.getBookingById(createdBookingid);
        expect(response404.status()).toBe(404);
    });
});