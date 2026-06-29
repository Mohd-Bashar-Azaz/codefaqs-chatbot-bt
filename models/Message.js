import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  text: { type: String, required: true },
  sender: { type: String, enum: ['user', 'bot'], required: true },
  mode: { type: String, enum: ['FAQ', 'AI'], required: true }, 
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Message', messageSchema);
