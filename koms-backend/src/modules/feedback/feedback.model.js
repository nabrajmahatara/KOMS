import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: [true, 'order reference is required'],
    },
    rating: {
      type: Number,
      required: [true, 'rating is required'],
      min: [1, 'rating must be at least 1'],
      max: [5, 'rating cannot exceed 5'],
      validate: {
        validator: Number.isInteger,
        message: 'rating must be a whole number',
      },
    },
    comment: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'comment cannot exceed 500 characters'],
    },
    customerName: {
      type: String,
      trim: true,
      default: 'Anonymous',
      maxlength: [100, 'name cannot exceed 100 characters'],
    },
  },
  { timestamps: true }
);

feedbackSchema.index({ order: 1 }, { unique: true });
feedbackSchema.index({ rating: 1 });
feedbackSchema.index({ createdAt: -1 });

export default mongoose.model('Feedback', feedbackSchema);
