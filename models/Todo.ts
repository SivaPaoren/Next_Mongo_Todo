import mongoose, { Schema, models } from "mongoose";

const todoSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    isDone: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Todo = models.Todo || mongoose.model("Todo", todoSchema);
export type TodoType = {
  _id: string;
  title: string;
  isDone: boolean;
};
