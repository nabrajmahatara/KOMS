import Order, { ORDER_STATUSES } from '../order/order.model.js';
import Table from '../table/table.model.js';
import asyncHandler from '../../utils/asyncHandler.js';
import ApiError from '../../utils/ApiError.js';
import ApiResponse from '../../utils/ApiResponse.js';

export const getTodayReport = asyncHandler(async (req, res) => {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const startOfTomorrow = new Date(startOfToday);
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

  const [summary] = await Order.aggregate([
    { $match: { createdAt: { $gte: startOfToday, $lt: startOfTomorrow } } },
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalRevenue: {
          $sum: { $cond: [{ $eq: ['$status', 'paid'] }, '$totalAmount', 0] },
        },
        statuses: { $push: '$status' },
      },
    },
  ]);

  const ordersByStatus = Object.fromEntries(ORDER_STATUSES.map((status) => [status, 0]));
  for (const status of summary?.statuses ?? []) ordersByStatus[status] += 1;

  res.status(200).json(new ApiResponse(200, {
    totalOrders: summary?.totalOrders ?? 0,
    totalRevenue: summary?.totalRevenue ?? 0,
    ordersByStatus,
  }, 'Today report fetched'));
});

export const getDateRangeReport = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) throw new ApiError(400, 'startDate and endDate query params are required');

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) throw new ApiError(400, 'Invalid date format');
  if (start > end) throw new ApiError(400, 'startDate must be before endDate');

  end.setHours(23, 59, 59, 999);

  const [summary] = await Order.aggregate([
    { $match: { createdAt: { $gte: start, $lte: end } } },
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalRevenue: {
          $sum: { $cond: [{ $eq: ['$status', 'paid'] }, '$totalAmount', 0] },
        },
        averageOrderValue: {
          $avg: { $cond: [{ $eq: ['$status', 'paid'] }, '$totalAmount', null] },
        },
        statuses: { $push: '$status' },
      },
    },
  ]);

  const ordersByStatus = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0]));
  for (const status of summary?.statuses ?? []) ordersByStatus[status] += 1;

  const dailyBreakdown = await Order.aggregate([
    { $match: { createdAt: { $gte: start, $lte: end } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        orders: { $sum: 1 },
        revenue: { $sum: { $cond: [{ $eq: ['$status', 'paid'] }, '$totalAmount', 0] } },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.status(200).json(new ApiResponse(200, {
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    totalOrders: summary?.totalOrders ?? 0,
    totalRevenue: summary?.totalRevenue ?? 0,
    averageOrderValue: Math.round((summary?.averageOrderValue ?? 0) * 100) / 100,
    ordersByStatus,
    dailyBreakdown: dailyBreakdown.map((d) => ({ date: d._id, orders: d.orders, revenue: d.revenue })),
  }, 'Date range report fetched'));
});

export const getTableOccupancySummary = asyncHandler(async (req, res) => {
  const tables = await Table.find().select('name capacity status').sort('name');

  const summary = { total: tables.length, free: 0, occupied: 0, reserved: 0 };
  for (const table of tables) summary[table.status] += 1;

  const totalCapacity = tables.reduce((sum, t) => sum + t.capacity, 0);
  const occupiedCapacity = tables.filter((t) => t.status === 'occupied').reduce((sum, t) => sum + t.capacity, 0);

  res.status(200).json(new ApiResponse(200, {
    summary,
    occupancyRate: summary.total > 0 ? Math.round((summary.occupied / summary.total) * 100) : 0,
    capacityUtilisation: totalCapacity > 0 ? Math.round((occupiedCapacity / totalCapacity) * 100) : 0,
    tables,
  }, 'Table occupancy summary fetched'));
});
