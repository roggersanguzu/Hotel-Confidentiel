import { Schema, model, models } from "mongoose";

const ReservationSchema = new Schema({
  reference: { type: String, required: true, unique: true },
  guest: { type: Schema.Types.ObjectId, ref: "User", index: true },
  guestName: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: String,
  roomSlug: { type: String, required: true },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  guests: { type: Number, min: 1, required: true },
  totalUGX: Number,
  status: { type: String, enum: ["pending", "confirmed", "checked-in", "completed", "cancelled"], default: "pending", index: true },
  preferences: { dietary: [String], accessibility: [String], notes: String },
}, { timestamps: true });

export const Reservation = models.Reservation || model("Reservation", ReservationSchema);
