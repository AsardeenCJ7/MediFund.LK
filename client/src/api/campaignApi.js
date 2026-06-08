const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const createCampaign = async (formData, token) => {
  const res = await fetch(`${API_URL}/campaigns`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Campaign submit failed");
  }

  return data;
};

// Fetch approved campaigns for the public page
export const getApprovedCampaigns = async () => {
  const res = await fetch(`${API_URL}/campaigns`);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch approved campaigns");
  }

  return data;
};

// Fetch patient's own campaigns
export const getMyCampaigns = async (token) => {
  const res = await fetch(`${API_URL}/campaigns/my`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch your campaigns");
  }

  return data;
};

// Fetch all campaigns for administrative verification queue
export const getAllCampaignsAdmin = async (token) => {
  const res = await fetch(`${API_URL}/campaigns/admin`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch admin campaigns");
  }

  return data;
};

// Approve or reject campaign
export const updateCampaignStatus = async (id, status, token) => {
  const res = await fetch(`${API_URL}/campaigns/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update campaign status");
  }

  return data;
};

// Upload document file
export const uploadFile = async (file, token) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/uploads`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Upload failed");
  }

  return data;
};
