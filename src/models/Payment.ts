import { Schema, model, models } from "mongoose";

const PaymentSchema = new Schema({
  reference: { type: String, required: true, unique: true },
  guest: { type: Schema.Types.ObjectId, ref: "User", index: true },
  reservation: { type: Schema.Types.ObjectId, ref: "Reservation" },
  amountUGX: { type: Number, required: true, min: 0 },
  method: { type: String, enum: ["card", "mobile-money", "bank-transfer", "cash"], required: true },
  provider: String,
  providerReference: String,
  status: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending", index: true },
  paidAt: Date,
}, { timestamps: true });

export const Payment = models.Payment || model("Payment", PaymentSchema);
