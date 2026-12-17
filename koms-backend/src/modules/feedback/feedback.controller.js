import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import {
  createFeedback,
  getAllFeedback,
  getFeedbackById,
  updateFeedback,
  deleteFeedback,
} from './feedback.service.js';

export const create = asyncHandler(async (req, res) => {
  const feedback = await createFeedback(req.body);
  res.status(201).json(new ApiResponse(201, feedback, 'Feedback created'));
});

export const getAll = asyncHandler(async (req, res) => {
  const feedbackList = await getAllFeedback(req.query);
  res.status(200).json(new ApiResponse(200, feedbackList, 'Feedback fetched'));
});

export const getById = asyncHandler(async (req, res) => {
  const feedback = await getFeedbackById(req.params.id);
  res.status(200).json(new ApiResponse(200, feedback, 'Feedback fetched'));
});

export const update = asyncHandler(async (req, res) => {
  const feedback = await updateFeedback(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, feedback, 'Feedback updated'));
});

export const remove = asyncHandler(async (req, res) => {
  await deleteFeedback(req.params.id);
  res.status(200).json(new ApiResponse(200, null, 'Feedback deleted'));
});
