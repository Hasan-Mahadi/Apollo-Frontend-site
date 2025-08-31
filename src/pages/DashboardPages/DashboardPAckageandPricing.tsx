/* eslint-disable @typescript-eslint/no-explicit-any */
import { HiBadgeCheck } from "react-icons/hi";
import { BiBadgeCheck } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { useGetAllSubscribtionQuery } from "../../store/api/subscription/subscriptionApi";
import { useState } from "react";

const DashboardPackageAndPricing = () => {
  const { data, error, isLoading } = useGetAllSubscribtionQuery(undefined);
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  // transform API data
  const pricingTiers =
    data?.data?.map((plan: any) => {
      const period =
        plan.billingCycle === "MONTHLY"
          ? "/month"
          : plan.billingCycle === "YEARLY"
          ? "/year"
          : "";

      return {
        id: plan.id,
        name: plan.planType,
        title: plan.planType.replace(/_/g, " "),
        description:
          plan.billingCycle === "ONE_TIME"
            ? "One-time payment, lifetime access."
            : `Billed ${plan.billingCycle.toLowerCase()}`,
        price:
          plan.billingCycle === "ONE_TIME"
            ? "Lifetime"
            : `$${plan.priceAmount.toFixed(2)}`,
        period,
        features: [
          {
            text: `Up to ${plan.dailyGenerations} generations/day`,
            included: true,
          },
          {
            text: `${plan.toneStylesAllowed} tone styles allowed`,
            included: true,
          },
          { text: "Access to public feed", included: plan.publicFeedAccess },
          {
            text: "Share posts in community feed",
            included: plan.communitySharing,
          },
          { text: "React & reply to posts", included: plan.postInteraction },
        ],
        buttonText:
          plan.billingCycle === "ONE_TIME" ? "Buy Now" : "Subscribe Now",
        popular: plan.billingCycle === "MONTHLY",
      };
    }) ?? [];

  if (isLoading) return <p className="text-center">Loading plans...</p>;
  if (error)
    return <p className="text-center text-red-500">Failed to load plans</p>;

  return (
    <div className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div
          className="flex items-center gap-2 mb-10 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
          <p className="text-lg font-medium">Package & Pricing</p>
        </div>

        {/* Header */}
        <div className="text-start mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Pick Your Path to Perfect Posts
          </h1>
          <p className="text-xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-[#3AADB2] via-[#178C91] to-[#0D777C] bg-clip-text text-transparent">
            From Free to Fierce - Choose How Honest You Want Your AI to Be.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl">
          {(showAll ? pricingTiers : pricingTiers.slice(0, 3)).map(
            (tier: any) => (
              <div
                key={tier.id}
                className="bg-[#232323] border border-gray-700 rounded-2xl p-6 relative"
              >
                {tier.popular && (
                  <div className="absolute top-1 -right-3 text-center bg-teal-500 text-white px-8 py-2 text-sm font-medium transform rotate-45 translate-x-6 translate-y-4">
                    Full Potential
                  </div>
                )}

                {/* Title & Price */}
                <div className="mb-6 flex flex-col items-start gap-2">
                  <div className="text-white text-sm mb-2 bg-[#323232] px-3 py-1 rounded-2xl">
                    {tier.name}
                  </div>
                  {tier.price ? (
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-3xl font-bold bg-gradient-to-r from-[#3AADB2] via-[#178C91] to-[#0D777C] bg-clip-text text-transparent">
                        {tier.price}
                      </span>
                      <span className="text-gray-400 text-sm">
                        {tier.period}
                      </span>
                    </div>
                  ) : (
                    <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-[#3AADB2] via-[#178C91] to-[#0D777C] bg-clip-text text-transparent">
                      {tier.title}
                    </h2>
                  )}
                  <p className="text-white text-sm">{tier.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {tier.features.map((f: any, index: number) => (
                    <div key={index} className="flex items-center gap-3">
                      {f.included ? (
                        <HiBadgeCheck className="w-5 h-5 text-teal-400" />
                      ) : (
                        <BiBadgeCheck className="w-5 h-5 text-gray-500" />
                      )}
                      <span
                        className={`text-sm ${
                          f.included ? "text-white" : "text-gray-500"
                        }`}
                      >
                        {f.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <button
                  className={`cursor-pointer w-full py-3 rounded-xl font-medium transition-colors ${
                    tier.popular
                      ? "bg-gradient-to-r from-[#3AADB2] to-[#0D777C] text-white hover:opacity-90"
                      : "bg-gray-200 text-gray-800"
                  }`}
                  onClick={() =>
                    navigate(`/dashboard/package/premium-checkout/${tier.id}`)
                  }
                >
                  {tier.buttonText}
                </button>
              </div>
            )
          )}
        </div>

        {/* Show More Button */}
        {pricingTiers.length > 3 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3AADB2] to-[#0D777C] text-white font-medium hover:opacity-90 transition"
            >
              {showAll ? "Show Less" : "Load More"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPackageAndPricing;
