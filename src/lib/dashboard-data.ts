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
    analyticsReservations, analyticsRequests, analyticsPayments,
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
    Reservation.find(scope).select("status roomSlug createdAt").sort({ createdAt: -1 }).limit(1500).lean(),
    ServiceRequest.find(scope).select("category status priority createdAt resolvedAt satisfactionScore").sort({ createdAt: -1 }).limit(1500).lean(),
    Payment.find(admin ? { status: "paid" } : { guest: userId, status: "paid" }).select("method amountUGX createdAt").sort({ createdAt: -1 }).limit(1500).lean(),
  ]);
  const monthlyReservations = await Promise.all(Array.from({ length: 6 }, (_, index) => {
    const start = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    const end = new Date(now.getFullYear(), now.getMonth() - (4 - index), 1);
    return Reservation.countDocuments({ ...scope, createdAt: { $gte: start, $lt: end } }).then(value => ({ label: start.toLocaleString("en", { month: "short" }), value }));
  }));
  const countBy = (items: Record<string, unknown>[], key: string) => Object.entries(items.reduce<Record<string, number>>((totals, item) => {
    const label = String(item[key] || "other").replaceAll("-", " ");
    totals[label] = (totals[label] || 0) + 1;
    return totals;
  }, {})).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
  const bookingStatus = countBy(analyticsReservations as unknown as Record<string, unknown>[], "status");
  const roomDemand = countBy(analyticsReservations as unknown as Record<string, unknown>[], "roomSlug").slice(0, 6);
  const serviceMix = countBy(analyticsRequests as unknown as Record<string, unknown>[], "category");
  const paymentMix = countBy(analyticsPayments as unknown as Record<string, unknown>[], "method");
  const heatmap = Array.from({ length: 7 }, (_, day) => Array.from({ length: 4 }, (_, period) => {
    const value = analyticsReservations.filter(item => {
      const date = new Date(item.createdAt as Date);
      const localHour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kampala", hour: "2-digit", hour12: false }).format(date));
      return date.getUTCDay() === day && Math.min(3, Math.floor(localHour / 6)) === period;
    }).length;
    return value;
  }));
  const revenueTrend = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    const value = analyticsPayments.reduce((sum, payment) => {
      const created = new Date(payment.createdAt as Date);
      return created.getFullYear() === date.getFullYear() && created.getMonth() === date.getMonth() ? sum + Number(payment.amountUGX || 0) : sum;
    }, 0);
    return { label: date.toLocaleString("en", { month: "short" }), value };
  });
  const satisfactionValues = analyticsRequests.map(item => Number(item.satisfactionScore || 0)).filter(Boolean);
  const satisfaction = satisfactionValues.length ? Math.round(satisfactionValues.reduce((sum, value) => sum + value, 0) / satisfactionValues.length * 10) / 10 : 0;
  return {
    reservations, arrivals, checkIns, orders, payments, revenue: revenue[0]?.total || 0,
    events, openRequests, urgentRequests, guests, admins,
    recentReservations: JSON.parse(JSON.stringify(recentReservations)),
    recentRequests: JSON.parse(JSON.stringify(recentRequests)),
    monthlyReservations, bookingStatus, roomDemand, serviceMix, paymentMix, heatmap, revenueTrend, satisfaction,
  };
}
