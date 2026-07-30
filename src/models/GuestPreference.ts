import { Schema, model, models } from "mongoose";

const GuestPreferenceSchema = new Schema({
  guest: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  bedArrangement: String,
  roomTemperature: Number,
  pillowPreference: String,
  dietaryRequirements: [String],
  allergies: [String],
  accessibilityRequirements: [String],
  housekeepingSchedule: String,
  minibarPreferences: [String],
  airportPickup: Boolean,
  celebration: { occasion: String, date: Date, notes: String },
  communicationChannel: { type: String, enum: ["email", "whatsapp", "sms"], default: "email" },
  stayIntent: { type: String, enum: ["restore", "focus", "celebrate", "explore"] },
  privacyLevel: { type: String, enum: ["private", "balanced", "social"] },
  expectedArrival: String,
  sensoryPreferences: [String],
}, { timestamps: true });

export const GuestPreference = models.GuestPreference || model("GuestPreference", GuestPreferenceSchema);
