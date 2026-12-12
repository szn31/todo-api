const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    // _id (an ObjectId) is created automatically by MongoDB
    title: {
      type: String,
      required: [true, 'title is required'],
      trim: true, // remove extra spaces before saving
      maxlength: [100, 'title must be at most 100 characters'],
    },
    description: { type: String, default: null },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date, default: null },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
    bufferCommands: false, // fail fast when the database is down
    toJSON: {
      versionKey: false,
      transform: (doc, ret) => {
        const { _id, ...rest } = ret;
        return { id: _id.toString(), ...rest }; // show _id as "id", first
      },
    },
  }
);

module.exports = mongoose.model('Task', taskSchema);
