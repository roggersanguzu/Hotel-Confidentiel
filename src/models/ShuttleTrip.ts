import { Schema, model, models } from "mongoose";

const ShuttleTripSchema = new Schema({
  guest: { type: Schema.Types.ObjectId, ref: "User", index: true },
  reservation: { type: Schema.Types.ObjectId, ref: "Reservation" },
  pickup: String,
  destination: String,
  scheduledAt: Date,
  driverName: String,
  driverPhone: String,
  vehicle: String,
  location: { lat: Number, lng: Number, updatedAt: Date },
  status: { type: String, enum: ["requested", "assigned", "en-route", "arrived", "completed", "cancelled"], default: "requested" },
}, { timestamps: true });

export const ShuttleTrip = models.ShuttleTrip || model("ShuttleTrip", ShuttleTripSchema);
