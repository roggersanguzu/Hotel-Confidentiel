import { Schema, model, models } from "mongoose";

const RoomSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    categorySlug: { type: String, required: true, index: true },
    unitCode: { type: String, trim: true, uppercase: true, sparse: true, unique: true },
    floor: { type: String, trim: true },
    description: String,
    priceUGX: { type: Number, required: true },
    priceUSD: Number,
    maxGuests: Number,
    amenities: [String],
    media: [{ url: String, publicId: String, resourceType: { type: String, default: "image" } }],
    panorama: {
      url: String,
      publicId: String,
      type: { type: String, enum: ["equirectangular", "matterport", "model3d"] },
    },
    status: {
      type: String,
      enum: ["available", "occupied", "cleaning", "maintenance", "out-of-service"],
      default: "available",
      index: true,
    },
    published: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Room = models.Room || model("Room", RoomSchema);
