import type { Metadata } from "next";
import { BookingForm } from "./booking-form";
import "./book.css";

export const metadata: Metadata = {
  title: "Book Your Stay", description: "Request your preferred room and travel dates directly from Hotel Le' Confidentiel in Arua.",
  alternates: { canonical: "/book" },
  openGraph: { title: "Book Hotel Le' Confidentiel", description: "Choose a room and send your preferred stay dates to our reservations team.", url: "/book", images: ["/images/rooms/penthouse.jpg"] },
};
export default function BookPage() { return <BookingForm />; }
