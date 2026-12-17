export const ORDER_TRANSITIONS = {
  awaiting_confirmation: ['pending', 'cancelled'],
  pending: ['confirmed', 'cancelled'],
  confirmed: ['preparing', 'cancelled'],
  preparing: ['ready', 'cancelled'],
  ready: ['served', 'cancelled'],
  served: ['paid'],
  paid: [],
  cancelled: [],
};

export const ITEM_TRANSITIONS = {
  pending: ['preparing'],
  preparing: ['ready'],
  ready: ['served'],
  served: [],
  cancelled: [],
};

export const EDITABLE_STATUSES = ['pending', 'confirmed'];
export const TERMINAL_STATUSES = ['paid', 'cancelled'];
export const ACTIVE_STATUSES = ['pending', 'confirmed', 'preparing', 'ready', 'served'];
