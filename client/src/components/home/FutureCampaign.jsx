import CampaignCard from "../campaign/CampaignCard";

const campaigns = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBUOYLS2N2iYW8BchSRClah3j-V0tpMl-dvaKtm-d79lxq9_yzONXeozeRcQUHFb8jFzPevK6gWGiDhZKvtSh1Phpd9FwkeA45exoZG6HAmzEELhsTLj86YwBYQwxyEQqvurNcziiFh9tPmyjwgIyPchP71EHdcYZs8up3r16TVNy6kPM8APNf9pP6amAWY6AH3o-l3IjNVZQ-Dqg4acrkqxk6nuyBdCfGZHu6iRoIsCRnSEA_yer8DEDPjhixNja-ZBUDOqVW34UGf",
    title: "Emergency Heart Surgery for Aryan",
    description:
      "Aryan needs urgent cardiac surgery at Lady Ridgeway Hospital.",
    raised: "LKR 1,200,000",
    goal: "LKR 1,600,000",
    percentage: 75,
    featured: true,
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCyUGkTftFfepIkGJSMN0rToVmsXOqiJxzcwu5tJil-PTDBevA_QA0nZ1Jce-0QFKHD7kEkrY5oXO0tCIcnA4SGAPH-RlPzqGRQVl9sJ7WACY27K23Z12AAb7sPL_7bCYzM82J-n9q2-eenOhKpl2aulXdXle5oHKiAjrwQmqsYTId2YLXbT7WP6YhHz0O5oiMRqTEypitOGybjf6chYajJZmogenfsAesKN7G7qSlH8bB4pKUnj87RrP_Us-UgzcG5NY6XZYhruSqN",
    title: "Help Mrs. Perera Beat Leukemia",
    description:
      "Chemotherapy costs are becoming impossible for the Perera family.",
    raised: "LKR 450,000",
    goal: "LKR 1,500,000",
    percentage: 30,
    featured: true,
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGfSQIN_glep6kBcxxdUXrcT9DDzcGKnWCXXHvZNGNoODgnILkPMdCRv3x5tK4s-X4RmQlq5HQq4GCFduHyM3n_vdjoMo4_du9Hx05cUp09laga1Wg0qKCCAgnbyaE6yhd9M6uzxwPQk8_h85G8PMaclp8gdv8mXRgSKrsFhLy2leKNgWYRfW4qQ2ubcWH2C9an-4Z1PVjVuZtAXUF6aRBUkTUxFa0bjVv3uyGYYtYTaI4JqR3SVNB43NxEKrfBpm8Y3MS0epDO2SY",
    title: "Urgent Kidney Transplant for Nimal",
    description:
      "Nimal urgently requires a kidney transplant at Kandy Hospital.",
    raised: "LKR 2,100,000",
    goal: "LKR 2,300,000",
    percentage: 92,
    featured: true,
  },

  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGfSQIN_glep6kBcxxdUXrcT9DDzcGKnWCXXHvZNGNoODgnILkPMdCRv3x5tK4s-X4RmQlq5HQq4GCFduHyM3n_vdjoMo4_du9Hx05cUp09laga1Wg0qKCCAgnbyaE6yhd9M6uzxwPQk8_h85G8PMaclp8gdv8mXRgSKrsFhLy2leKNgWYRfW4qQ2ubcWH2C9an-4Z1PVjVuZtAXUF6aRBUkTUxFa0bjVv3uyGYYtYTaI4JqR3SVNB43NxEKrfBpm8Y3MS0epDO2SY",
    title: "Urgent Kidney Transplant for Nimal",
    description:
      "Nimal urgently requires a kidney transplant at Kandy Hospital.",
    raised: "LKR 2,100,000",
    goal: "LKR 2,300,000",
    percentage: 92,
    featured: true,
  },
];

export default function FeaturedCampaigns() {
  const featuredCampaigns = campaigns.filter((campaign) => campaign.featured);

  return (
    <section className="bg-[#f7f9fb] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <h2 className="mb-3 text-3xl font-extrabold text-[#004e61] md:text-4xl">
              Featured Campaigns
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-[#3e4948] md:text-base">
              Verified and urgent medical fundraising campaigns across Sri
              Lanka.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCampaigns.map((campaign) => (
            <CampaignCard key={campaign.title} {...campaign} small />
          ))}
        </div>
      </div>
    </section>
  );
}
