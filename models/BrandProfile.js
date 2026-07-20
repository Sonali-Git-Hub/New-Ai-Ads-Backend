import mongoose from 'mongoose';

const BrandProfileSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SocialAgentWorkspace',
      required: true,
    },
    companyName: { type: String },
    website: { type: String },
    companyOverviewText: { type: String },
    companyOverviewFileUrl: { type: String },
    companyOverviewFileUrls: [String],
    logoUrl: { type: String },
    brandColors: [String],
    themePreference: { type: String },
    toneOfVoice: { type: mongoose.Schema.Types.Mixed },
    ctaStyle: { type: mongoose.Schema.Types.Mixed },
    dosAndDonts: { type: String },
    extractedBrandSummary: { type: String },
    socialMediaLinks: {
      instagram: { type: String },
      linkedin: { type: String },
      twitter: { type: String },
      facebook: { type: String },
      youtube: { type: String },
    },
    // Preference Memory (Phase 3)
    preferredTone: { type: String },
    preferredHookStyle: { type: String },
    preferredCtaStyle: { type: String },
    preferredVisualDirection: { type: String },
    preferredLogoPlacement: {
      type: String,
      enum: ['Top-Left', 'Top-Right', 'Bottom-Left', 'Bottom-Right', 'None'],
      default: 'Top-Right',
    },
    brandSafeWordRules: [String],
    targetEthnicity: { type: mongoose.Schema.Types.Mixed, default: 'Global' },
    postApprovalRequired: { type: Boolean, default: true },
    defaultSchedulingTime: { type: String, default: '10:00 AM' },
    fontFamily: { type: String, default: 'Inter' },

    // NEW STRATEGIC INPUTS
    targetIndustry: { type: String },
    targetAudience: { type: mongoose.Schema.Types.Mixed },
    contentObjective: { type: mongoose.Schema.Types.Mixed },
    campaignMonth: { type: String },
    postingFrequency: { type: String },
    calendarDuration: { type: String, default: '30' },

    // THE CORE BASE: FINAL STRUCTURED IDENTITY
    structuredIdentity: {
      brand_name: { type: String },
      industry: { type: String },
      target_audience: { type: String },
      tone: { type: String },
      cta_style: { type: String },
      products_services: [String],
      brand_values: [String],
      content_angles: [String],
      color_palette: [String],
      platform_focus: { type: [String], default: ['instagram', 'linkedin', 'twitter'] },
      posting_frequency: { type: String, default: 'daily' },
      goal: { type: String, default: 'engagement + awareness + conversion' },
    },
  },
  { timestamps: true }
);

export const BrandProfile = mongoose.models.BrandProfile || mongoose.model('BrandProfile', BrandProfileSchema);
export default BrandProfile;

// ─── Brand Intelligence Sub-Models ────────────────────────────────────────────
// Each section is stored as a versioned document linked to a workspace.

const brandSectionMeta = {
  workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'SocialAgentWorkspace', required: true },
  version:     { type: Number, default: 1 },
  isCurrent:   { type: Boolean, default: true },
  isApproved:  { type: Boolean, default: false },
  aiConfidence:{ type: Number, default: 85 },
  updatedBy:   { type: String, default: 'system' },
  regeneratedAt: { type: Date },
};

const makeSectionModel = (name, extraFields = {}) => {
  const schema = new mongoose.Schema({ ...brandSectionMeta, ...extraFields }, { timestamps: true, strict: false });
  return mongoose.models[name] || mongoose.model(name, schema);
};

export const BrandCompanyInformation = makeSectionModel('BrandCompanyInformation');
export const BrandIdentity           = makeSectionModel('BrandIdentity');
export const BrandPersonality        = makeSectionModel('BrandPersonality');
export const BrandVoice              = makeSectionModel('BrandVoice');
export const BrandTargetAudience     = makeSectionModel('BrandTargetAudience');
export const BrandProducts           = makeSectionModel('BrandProducts');
export const BrandKeywords           = makeSectionModel('BrandKeywords');
export const BrandContentStrategy    = makeSectionModel('BrandContentStrategy');
export const BrandCTA                = makeSectionModel('BrandCTA');
export const BrandSocial             = makeSectionModel('BrandSocial');
export const BrandCompetitors        = makeSectionModel('BrandCompetitors');
export const BrandVisualIdentity     = makeSectionModel('BrandVisualIdentity');
export const BrandSWOT               = makeSectionModel('BrandSWOT');
export const BrandPreferences        = makeSectionModel('BrandPreferences');
