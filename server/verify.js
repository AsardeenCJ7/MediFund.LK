import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./src/models/User.js";
import Campaign from "./src/models/Campaign.js";

dotenv.config();

async function runVerify() {
  console.log("Connecting to Database at:", process.env.MONGO_URI);
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Database connected successfully.");

  // Clear previous test users and campaigns
  await User.deleteMany({ email: /test.*@medifund\.lk/ });
  await Campaign.deleteMany({}); 

  console.log("\n--- TEST 1: Role Escalation Prevention ---");
  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Test Admin",
        email: "testadmin@medifund.lk",
        password: "password123",
        role: "admin"
      })
    });
    const data = await res.json();
    console.log("Admin Registration status code:", res.status);
    console.log("Admin Registration response:", data);
  } catch (error) {
    console.log("Admin Registration failed:", error);
  }

  console.log("\n--- TEST 2: Email Format Validation ---");
  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Test Email",
        email: "testemail_invalid",
        password: "password123",
        role: "patient"
      })
    });
    const data = await res.json();
    console.log("Invalid Email Registration status code:", res.status);
    console.log("Invalid Email Registration response:", data);
  } catch (error) {
    console.log("Invalid Email Registration failed:", error);
  }

  console.log("\n--- TEST 3: Password Length Validation ---");
  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Test Pass",
        email: "testpass@medifund.lk",
        password: "123",
        role: "patient"
      })
    });
    const data = await res.json();
    console.log("Short Password Registration status code:", res.status);
    console.log("Short Password Registration response:", data);
  } catch (error) {
    console.log("Short Password Registration failed:", error);
  }

  console.log("\n--- TEST 4: Valid Patient Registration & Login ---");
  let patientToken = "";
  let patientId = "";
  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Test Patient",
        email: "testpatient@medifund.lk",
        password: "password123",
        role: "patient"
      })
    });
    const data = await res.json();
    console.log("Patient Registration response status:", res.status);
    patientToken = data.token;
    patientId = data.user.id;
  } catch (error) {
    console.log("Patient Registration failed:", error);
  }

  console.log("\n--- TEST 5: Create Campaign ---");
  let campaignId = "";
  try {
    const res = await fetch("http://localhost:5000/api/campaigns", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${patientToken}`
      },
      body: JSON.stringify({
        patient: {
          fullName: "Test Patient",
          age: 30,
          gender: "Male"
        },
        medical: {
          condition: "Heart Bypass Surgery",
          hospital: "Colombo General"
        },
        fundraising: {
          title: "Urgent Surgery Fund",
          targetAmount: 500000
        }
      })
    });
    const data = await res.json();
    console.log("Create Campaign response status:", res.status);
    console.log("Created campaign:", data.campaign ? data.campaign.fundraising.title : null);
    campaignId = data.campaign._id;
  } catch (error) {
    console.log("Create Campaign failed:", error);
  }

  console.log("\n--- TEST 6: Fetch Approved Campaigns (Public) ---");
  try {
    const res = await fetch("http://localhost:5000/api/campaigns");
    const data = await res.json();
    console.log("Approved campaigns (should not show the pending campaign):", data.campaigns);
  } catch (error) {
    console.log("Fetch Approved failed:", error);
  }

  console.log("\n--- TEST 7: Setup and Authenticate Admin ---");
  // Register an admin by creating a user and modifying role directly in DB
  const adminUser = await User.create({
    fullName: "System Admin",
    email: "testadmin@medifund.lk",
    password: "password123",
    role: "patient" // start as patient to avoid block, then escalate
  });
  adminUser.role = "admin";
  await adminUser.save();
  console.log("Admin account directly created and escalated to 'admin' in DB.");

  // Login as admin
  const loginRes = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "testadmin@medifund.lk",
      password: "password123"
    })
  });
  const loginData = await loginRes.json();
  const adminToken = loginData.token;
  console.log("Admin logged in successfully. Token retrieved.");

  console.log("\n--- TEST 8: Fetch Admin Verification Queue ---");
  try {
    const res = await fetch("http://localhost:5000/api/campaigns/admin", {
      headers: { "Authorization": `Bearer ${adminToken}` }
    });
    const data = await res.json();
    console.log("Admin campaigns list length:", data.campaigns.length);
    console.log("Pending campaign title in admin queue:", data.campaigns[0].fundraising.title);
  } catch (error) {
    console.log("Fetch Admin Queue failed:", error);
  }

  console.log("\n--- TEST 9: Approve Campaign as Admin ---");
  try {
    const res = await fetch(`http://localhost:5000/api/campaigns/${campaignId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${adminToken}`
      },
      body: JSON.stringify({ status: "approved" })
    });
    const data = await res.json();
    console.log("Approve Campaign response:", data.message);
  } catch (error) {
    console.log("Approve Campaign failed:", error);
  }

  console.log("\n--- TEST 10: Fetch Approved Campaigns (Public) After Approval ---");
  try {
    const res = await fetch("http://localhost:5000/api/campaigns");
    const data = await res.json();
    console.log("Approved campaigns count (should be 1):", data.campaigns.length);
    console.log("Approved campaign title:", data.campaigns[0].fundraising.title);
  } catch (error) {
    console.log("Fetch Approved failed:", error);
  }

  console.log("\n--- Clean up ---");
  await User.deleteMany({ email: /test.*@medifund\.lk/ });
  await Campaign.deleteMany({});
  console.log("Database cleaned up.");
  
  await mongoose.disconnect();
  console.log("Disconnected from Database.");
}

runVerify().catch(async (err) => {
  console.error("Verification failed with error:", err);
  await mongoose.disconnect();
});
