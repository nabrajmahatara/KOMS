import Notification from './notification.model.js';
import { getIO } from '../../config/socket.js';
import logger from '../../utils/logger.js';

export async function createNotification({ recipient, type, message, relatedOrder }) {
  const notification = await Notification.create({ recipient, type, message, relatedOrder });

  try {
    getIO().to(`user:${recipient}`).emit('notification:new', notification);
  } catch (err) {
    logger.error('Failed to emit socket notification', { recipient, error: err.message });
  }

  return notification;
}
