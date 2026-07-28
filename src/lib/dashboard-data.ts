import { connectToDatabase } from "./mongodb";
import { Reservation } from "@/models/Reservation";
import { CheckIn } from "@/models/CheckIn";
import { Order } from "@/models/Order";
import { Payment } from "@/models/Payment";
import { EventBooking } from "@/models/EventBooking";
import { ServiceRequest } from "@/models/ServiceRequest";
import { User } from "@/models/User";

export async function getDashboardData(userId: string, admin: boolean) {
  await connectToDatabase();
  const scope = admin ? {} : { guest: userId };
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const [
    reservations, arrivals, checkIns, orders, payments, revenue, events,
    openRequests, urgentRequests, guests, admins, recentReservations, recentRequests,
  ] = await Promise.all([
    Reservation.countDocuments(scope),
    Reservation.countDocuments({ ...scope, checkIn: { $gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()), $lt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) }, status: { $ne: "cancelled" } }),
    CheckIn.countDocuments(scope),
    Order.countDocuments({ ...scope, status: { $in: ["received", "preparing", "ready"] } }),
    Payment.countDocuments(admin ? { status: "paid", createdAt: { $gte: monthStart } } : { guest: userId, status: "paid" }),
    Payment.aggregate([{ $match: admin ? { status: "paid", createdAt: { $gte: monthStart } } : { guest: userId, status: "paid" } }, { $group: { _id: null, total: { $sum: "$amountUGX" } } }]),
    EventBooking.countDocuments(admin ? { status: { $in: ["inquiry", "proposal", "confirmed"] } } : { client: userId }),
    ServiceRequest.countDocuments({ ...scope, status: { $in: ["open", "assigned", "in-progress"] } }),
    ServiceRequest.countDocuments({ ...scope, priority: "urgent", status: { $ne: "closed" } }),
    admin ? User.countDocuments({ role: "guest", isActive: true }) : Promise.resolve(0),
    admin ? User.countDocuments({ role: { $in: ["admin", "superadmin"] }, isActive: true }) : Promise.resolve(0),
    Reservation.find(scope).sort({ createdAt: -1 }).limit(5).lean(),
    ServiceRequest.find(scope).sort({ createdAt: -1 }).limit(5).lean(),
  ]);
  const monthlyReservations = await Promise.all(Array.from({ length: 6 }, (_, index) => {
    const start = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    const end = new Date(now.getFullYear(), now.getMonth() - (4 - index), 1);
    return Reservation.countDocuments({ ...scope, createdAt: { $gte: start, $lt: end } }).then(value => ({ label: start.toLocaleString("en", { month: "short" }), value }));
  }));
  return {
    reservations, arrivals, checkIns, orders, payments, revenue: revenue[0]?.total || 0,
    events, openRequests, urgentRequests, guests, admins,
    recentReservations: JSON.parse(JSON.stringify(recentReservations)),
    recentRequests: JSON.parse(JSON.stringify(recentRequests)),
    monthlyReservations,
  };
}
