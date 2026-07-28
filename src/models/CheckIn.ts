import { Schema, model, models } from "mongoose";

const CheckInSchema = new Schema({
  reservation: { type: Schema.Types.ObjectId, ref: "Reservation", required: true, unique: true },
  guest: { type: Schema.Types.ObjectId, ref: "User", required: true },
  identityDocument: { url: String, publicId: String },
  arrivalTime: Date,
  airportPickup: Boolean,
  emergencyContact: String,
  acceptedPoliciesAt: Date,
  status: { type: String, enum: ["draft", "submitted", "verified"], default: "draft" },
}, { timestamps: true });

export const CheckIn = models.CheckIn || model("CheckIn", CheckInSchema);
