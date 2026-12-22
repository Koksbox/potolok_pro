import mongoose from 'mongoose';

const ceilingTypeSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    group: { type: String, required: true },
    short: { type: String, required: true },
    description: { type: String, required: true },
    does: [{ type: String }],
    rooms: { type: String, required: true },
    image: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('CeilingType', ceilingTypeSchema);
