import mongoose from 'mongoose';

const UploadAssetSchema = new mongoose.Schema({
  workspaceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SocialAgentWorkspace',
    required: true,
  },
  assetType: {
    type: String,
  },
  gcsUrl: { type: String },
  fileName: { type: String, required: true },
  mimeType: { type: String },
  isDiscovered: { type: Boolean, default: false },
  isApproved: { type: Boolean, default: false },
  meta: { type: mongoose.Schema.Types.Mixed },
}, {
  timestamps: true
});

export default mongoose.models.UploadAsset || mongoose.model('UploadAsset', UploadAssetSchema);
