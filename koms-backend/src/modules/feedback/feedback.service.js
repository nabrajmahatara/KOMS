import Feedback from './feedback.model.js';
import Order from '../order/order.model.js';
import ApiError from '../../utils/ApiError.js';

export async function createFeedback({ order, rating, comment, customerName }) {
  const orderDoc = await Order.findById(order);
  if (!orderDoc) throw new ApiError(404, 'Order not found');

  if (!['served', 'paid'].includes(orderDoc.status)) {
    throw new ApiError(400, 'Feedback can only be left for served or paid orders');
  }

  const existing = await Feedback.findOne({ order });
  if (existing) throw new ApiError(409, 'Feedback already exists for this order');

  return Feedback.create({ order, rating, comment, customerName });
}

export async function getAllFeedback(query = {}) {
  const filter = {};
  if (query.rating) filter.rating = Number(query.rating);
  if (query.startDate || query.endDate) {
    filter.createdAt = {};
    if (query.startDate) filter.createdAt.$gte = new Date(query.startDate);
    if (query.endDate) filter.createdAt.$lte = new Date(query.endDate);
  }

  return Feedback.find(filter)
    .sort('-createdAt')
    .populate('order', 'table totalAmount status createdAt');
}

export async function getFeedbackById(id) {
  const feedback = await Feedback.findById(id)
    .populate('order', 'table totalAmount status createdAt');
  if (!feedback) throw new ApiError(404, 'Feedback not found');
  return feedback;
}

export async function updateFeedback(id, updates) {
  const feedback = await Feedback.findById(id);
  if (!feedback) throw new ApiError(404, 'Feedback not found');

  if (updates.rating !== undefined) feedback.rating = updates.rating;
  if (updates.comment !== undefined) feedback.comment = updates.comment;
  if (updates.customerName !== undefined) feedback.customerName = updates.customerName;

  await feedback.save();
  return feedback.populate('order', 'table totalAmount status createdAt');
}

export async function deleteFeedback(id) {
  const feedback = await Feedback.findByIdAndDelete(id);
  if (!feedback) throw new ApiError(404, 'Feedback not found');
  return feedback;
}
