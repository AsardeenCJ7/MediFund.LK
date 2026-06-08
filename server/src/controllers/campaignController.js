import Campaign from "../models/Campaign.js";

export const createCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Campaign submitted successfully",
      campaign,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Campaign submit failed",
      error: error.message,
    });
  }
};

export const getMyCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ createdBy: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      campaigns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get campaigns",
      error: error.message,
    });
  }
};

// Fetch all approved campaigns (Public)
export const getApprovedCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ status: "approved" }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      campaigns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get approved campaigns",
      error: error.message,
    });
  }
};

// Fetch all campaigns with optional status filtering (Admin only)
export const getAllCampaignsAdmin = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};
    if (status) {
      query.status = status;
    }

    const campaigns = await Campaign.find(query)
      .populate("createdBy", "fullName email phone role")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      campaigns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get campaigns for admin",
      error: error.message,
    });
  }
};

// Update campaign approval status (Admin only)
export const updateCampaignStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["approved", "rejected", "pending"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value. Must be 'approved', 'rejected', or 'pending'",
      });
    }

    const campaign = await Campaign.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    res.json({
      success: true,
      message: `Campaign status updated to ${status}`,
      campaign,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update campaign status",
      error: error.message,
    });
  }
};