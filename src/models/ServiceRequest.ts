import { Schema, model, models } from "mongoose";

const ServiceRequestSchema = new Schema({
  reference: { type: String, required: true, unique: true },
  guest: { type: Schema.Types.ObjectId, ref: "User", index: true },
  reservation: { type: Schema.Types.ObjectId, ref: "Reservation" },
  category: { type: String, enum: ["housekeeping", "maintenance", "concierge", "transport", "feedback", "other"], required: true, index: true },
  title: { type: String, required: true },
  description: String,
  priority: { type: String, enum: ["low", "normal", "high", "urgent"], default: "normal" },
  assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
  status: { type: String, enum: ["open", "assigned", "in-progress", "resolved", "closed"], default: "open", index: true },
  satisfactionScore: { type: Number, min: 1, max: 5 },
  resolvedAt: Date,
}, { timestamps: true });

export const ServiceRequest = models.ServiceRequest || model("ServiceRequest", ServiceRequestSchema);
