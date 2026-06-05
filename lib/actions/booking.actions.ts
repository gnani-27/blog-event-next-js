"use server";

import { Booking } from "@/database";
import connectDB from "../mongodb";

export const createBooking = async ({
  eventId,
  slug,
  email,
}: {
  eventId: string;
  slug: string;
  email: string;
}) => {
  try {
    await connectDB();

    // Step 1: Check if booking already exists
    const existingBooking = await Booking.findOne({
      eventId,
      email,
    });

    if (existingBooking) {
      return {
        success: false,
        message: "You have already booked this event",
      };
    }

    // Step 2: Create booking
    await Booking.create({ eventId, slug, email });

    return {
      success: true,
      message: "Booking successful",
    };
  } catch (error: any) {
    return {
      success: false,
      message: "Booking failed",
      error: error.message,
    };
  }
};
