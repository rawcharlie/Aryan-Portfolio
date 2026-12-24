import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { AppointmentBooking } from "@/sections/booking/appointment-booking";

export const metadata: Metadata = {
  title: `Book an Appointment | ${siteConfig.name}`,
  description: `Select a suitable date and time to schedule an appointment with ${siteConfig.name}.`,
};

export default function BookPage() {
  return <AppointmentBooking />;
}
