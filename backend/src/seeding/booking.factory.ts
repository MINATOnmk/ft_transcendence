import { setSeederFactory } from "typeorm-extension";
import { Booking } from "@/booking/entities/booking.entity.js";
import { BookingStatus } from "@/booking/enums/booking-status.enum.js";
import { faker } from "@faker-js/faker";

export const bookingFactory = setSeederFactory(Booking, () => {
  const booking = new Booking();

  booking.reason = faker.lorem.sentence();
  booking.notes = faker.lorem.sentence();
  booking.status = faker.helpers.arrayElement(Object.values(BookingStatus));

  booking.created_by = faker.string.uuid();

  if (booking.status === BookingStatus.CANCELLED) {
    booking.cancelled_by = booking.created_by;
    booking.cancellation_reason = faker.lorem.sentence();
  } else {
    booking.cancelled_by = null;
  }

  return booking;
});