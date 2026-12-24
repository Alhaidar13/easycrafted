import { createServerFn } from "@tanstack/react-start";
import { bookingSchema, prepareBooking } from "./booking";
// Public, stateless validation only. No records are retained and no message is sent automatically.
export const createBookingLink = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => bookingSchema.parse(data))
  .handler(async ({ data }) => prepareBooking(data));
