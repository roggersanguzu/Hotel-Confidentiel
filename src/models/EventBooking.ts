import { Schema, model, models } from "mongoose";

const EventBookingSchema = new Schema({
  reference: { type: String, required: true, unique: true },
  client: { type: Schema.Types.ObjectId, ref: "User", index: true },
  contactName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  preferredContact: { type: String, enum: ["phone", "email", "whatsapp"], default: "phone" },
  eventType: { type: String, enum: ["conference", "wedding", "workshop", "exhibition", "private-dining", "other"], required: true },
  venue: String,
  eventDate: { type: Date, required: true },
  attendees: { type: Number, min: 1 },
  packageName: String,
  estimatedUGX: Number,
  requirements: String,
  adminNotes: String,
  respondedAt: Date,
  status: { type: String, enum: ["inquiry", "proposal", "confirmed", "completed", "cancelled"], default: "inquiry", index: true },
}, { timestamps: true });

export const EventBooking = models.EventBooking || model("EventBooking", EventBookingSchema);
