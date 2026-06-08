import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  fullName: { type: String, trim: true },
  age: { type: Number },
  gender: { type: String },
  nic: { type: String, trim: true },
  address: { type: String, trim: true },
  city: { type: String, trim: true },
  phone: { type: String, trim: true },
  email: { type: String, lowercase: true, trim: true }
}, { _id: false });

const medicalSchema = new mongoose.Schema({
  condition: { type: String, trim: true },
  category: { type: String },
  treatment: { type: String },
  urgency: { type: String },
  hospital: { type: String, trim: true },
  doctor: { type: String, trim: true },
  startDate: { type: Date },
  endDate: { type: Date },
  summary: { type: String, trim: true }
}, { _id: false });

const fundraisingSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  targetAmount: { type: Number, required: true },
  collectedAmount: { type: Number, default: 0 },
  deadline: { type: Date },
  shortDescription: { type: String, trim: true },
  fundUsage: { type: String, trim: true }
}, { _id: false });

const documentsSchema = new mongoose.Schema({
  patientPhoto: { type: String },
  medicalReport: { type: String },
  doctorLetter: { type: String },
  hospitalEstimate: { type: String },
  identityDocument: { type: String }
}, { _id: false });

const contactSchema = new mongoose.Schema({
  ownerName: { type: String, trim: true },
  ownerEmail: { type: String, lowercase: true, trim: true },
  ownerPhone: { type: String, trim: true },
  whatsapp: { type: String, trim: true },
  accountHolder: { type: String, trim: true },
  bankName: { type: String, trim: true },
  branch: { type: String, trim: true },
  accountNumber: { type: String, trim: true },
  institutionPerson: { type: String, trim: true },
  institutionPhone: { type: String, trim: true }
}, { _id: false });

const campaignSchema = new mongoose.Schema(
  {
    patient: patientSchema,
    medical: medicalSchema,
    fundraising: fundraisingSchema,
    documents: documentsSchema,
    contact: contactSchema,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Campaign", campaignSchema);
