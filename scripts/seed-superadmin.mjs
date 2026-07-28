import bcrypt from "bcryptjs";
import dns from "node:dns";
import mongoose from "mongoose";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const { MONGODB_URI, SUPERADMIN_EMAIL, SUPERADMIN_INITIAL_PASSWORD } = process.env;

if (!MONGODB_URI || !SUPERADMIN_EMAIL || !SUPERADMIN_INITIAL_PASSWORD) {
  throw new Error("MONGODB_URI, SUPERADMIN_EMAIL and SUPERADMIN_INITIAL_PASSWORD are required.");
}

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["superadmin", "admin", "guest"], default: "guest" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

try {
  await mongoose.connect(MONGODB_URI);
  const passwordHash = await bcrypt.hash(SUPERADMIN_INITIAL_PASSWORD, 12);
  await User.findOneAndUpdate(
    { email: SUPERADMIN_EMAIL.toLowerCase() },
    {
      $set: {
        name: "Hotel Super Administrator",
        passwordHash,
        role: "superadmin",
        isActive: true,
      },
    },
    { upsert: true, runValidators: true },
  );
  console.log(`Super administrator is ready: ${SUPERADMIN_EMAIL}`);
} finally {
  await mongoose.disconnect();
}
