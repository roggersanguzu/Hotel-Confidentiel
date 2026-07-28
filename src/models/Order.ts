import { Schema, model, models } from "mongoose";

const OrderSchema = new Schema({
  guest: { type: Schema.Types.ObjectId, ref: "User" },
  reservation: { type: Schema.Types.ObjectId, ref: "Reservation" },
  servicePoint: { type: String, enum: ["room", "restaurant", "pool"], required: true },
  roomOrTable: String,
  items: [{ name: String, quantity: Number, unitPriceUGX: Number, notes: String }],
  totalUGX: Number,
  status: { type: String, enum: ["received", "preparing", "ready", "delivered", "cancelled"], default: "received", index: true },
}, { timestamps: true });

export const Order = models.Order || model("Order", OrderSchema);
