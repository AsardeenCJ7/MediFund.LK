import express from "express";
import {
  createCampaign,
  getMyCampaigns,
  getApprovedCampaigns,
  getAllCampaignsAdmin,
  updateCampaignStatus,
} from "../controllers/campaignController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public route to view approved campaigns
router.get("/", getApprovedCampaigns);

// Patient campaign routes
router.post("/", protect, allowRoles("patient"), createCampaign);
router.get("/my", protect, allowRoles("patient"), getMyCampaigns);

// Admin-only moderation routes
router.get("/admin", protect, allowRoles("admin"), getAllCampaignsAdmin);
router.patch("/:id/status", protect, allowRoles("admin"), updateCampaignStatus);

export default router;
