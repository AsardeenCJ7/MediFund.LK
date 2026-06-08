import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Home from "../pages/Home";
import CampaignDetails from "../pages/CampaignDetails";
import StartCampaign from "../pages/StartCampaign";
import About from "../pages/About";
import HowItWorks from "../pages/HowItWorks";
import Login from "../pages/Login";
import Register from "../pages/Register";

import AdminDashboard from "../pages/dashboards/AdminDashboard";
import PatientDashboard from "../pages/dashboards/PatientDashboard";
import DonorDashboard from "../pages/dashboards/DonorDashboard";
import VolunteerDashboard from "../pages/dashboards/VolunteerDashboard";

import DonateAmount from "../pages/donations/DonateAmount";
import DonatePayment from "../pages/donations/DonatePayment";
import DonationSuccess from "../pages/donations/DonationSuccess";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/campaigns" element={<CampaignDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/donate/:campaignId" element={<DonateAmount />} />
        <Route path="/donate/:campaignId/payment" element={<DonatePayment />} />
        <Route
          path="/donate/:campaignId/success"
          element={<DonationSuccess />}
        />

        <Route
          path="/start-campaign"
          element={
            <ProtectedRoute>
              <StartCampaign />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/patient"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/donor"
        element={
          <ProtectedRoute allowedRoles={["donor"]}>
            <DonorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/volunteer"
        element={
          <ProtectedRoute allowedRoles={["volunteer"]}>
            <VolunteerDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
