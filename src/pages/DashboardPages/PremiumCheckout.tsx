/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";

import { FaArrowLeft } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  useStripe,
  useElements,
  CardElement,
} from "@stripe/react-stripe-js";
import { useGetAllSubscribtionQuery } from "../../store/api/subscription/subscriptionApi";
import { useAppSelector } from "../../hooks/useRedux";
import { selectUser } from "../../store/Slices/AuthSlice/authSlice";
import { toast } from "sonner";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);
console.log("ami env ", import.meta.env.VITE_STRIPE_KEY);

function CheckoutForm() {
  const { data } = useGetAllSubscribtionQuery(undefined);

  const user = useAppSelector(selectUser);
  console.log("ami user", user);
  // transform API data into UI-friendly tiers
  console.log("iam checkout page", data);

  const [loading, setLoading] = useState(false);
  const { planId } = useParams<{ planId: string }>();
  console.log("Selected plan ID:", planId);
  const currentData = data?.data?.find((plan: any) => plan.id === planId);
  console.log("Current plan data ha:", currentData);

  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  //  Add React state for form inputs
  const [cardName, setCardName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // this is the handel submit fun

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || !currentData) return;

    setLoading(true);

    try {
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) return;

      // 🔹 Create Stripe payment method
      const { paymentMethod, error } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
        billing_details: { name: cardName || name, email },
      });

      if (error) {
        alert(error.message);
        setLoading(false);
        return;
      }

      // 🔹 Build payload for backend
      const payload = {
        planInfo: {
          plan: currentData.planType,
          billingInterval: currentData.billingCycle, // or "YEAR" if you add dropdown later
          subscriptionId: currentData.id,
        },
        customerEmail: email,
        paymentMethodId: paymentMethod?.id,
        userId: user?.userId,
      };
      console.log("ami ready to go for pyment:", payload);

      // 🔹 Send to backend
      const res = await fetch(
        "http://localhost:5000/api/stripe/create-subscription",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await res.json();
      console.log("ami result vai", result);
      if (result.subscriptionId) {
        toast.success("Payment successful");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <div
          className="flex items-center gap-2 mb-10 cursor-pointer "
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
          <p className="text-lg font-medium">Subscription Checkout</p>
        </div>

        <h1 className="text-4xl font-bold mb-8">Go With Premium</h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col xl:flex-row justify-center items-start gap-8 w-full"
        >
          {/* Payment Form */}
          <div className="bg-[#232323] border border-teal-500 rounded-2xl p-6 w-full xl:w-2/3">
            {/* Card Info */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Name on card"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full bg-gray-200 text-gray-800 px-4 py-3 rounded-lg"
              />
            </div>

            {/* General Info */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-200 text-gray-800 px-4 py-3 rounded-lg"
              />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-200 text-gray-800 px-4 py-3 rounded-lg"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-gray-200 text-gray-800 px-4 py-3 rounded-lg"
                />
              </div>
            </div>

            {/* Stripe Card */}
            <div className="bg-gray-200 text-gray-800 px-4 py-3 rounded-lg">
              <CardElement options={{ hidePostalCode: true }} />
            </div>
          </div>

          {/* Order Summary — keep everything as is */}
          <div className="bg-[#232323] border border-teal-500 rounded-2xl p-6 w-full xl:w-1/3">
            <div className="mb-3 flex flex-col items-start justify-start gap-1">
              <div className="text-white text-sm mb-2 bg-[#323232] px-3 py-1 rounded-2xl">
                Premium
              </div>
              <div className="flex items-baseline gap-1 ">
                <span className="bg-gradient-to-r from-[#3AADB2] via-[#178C91] to-[#0D777C] bg-clip-text text-transparent text-4xl font-bold">
                  ${currentData?.priceAmount}
                </span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <p className="text-gray-300 text-sm">
                No limits. Unlock and enjoy all potential of AI
              </p>
            </div>

            <div className="mb-2">
              <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

              <p className="text-gray-400 text-sm mb-2">Cancel anytime</p>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span>Monthly</span>
                  <span>${currentData?.priceAmount}</span>
                </div>
                <div className="flex justify-between">
                  {/* Placeholder if needed */}
                </div>
                <div className="border-t border-gray-600 pt-3">
                  <div className="flex justify-between font-semibold">
                    <span>Total Payable</span>
                    <span>${currentData?.priceAmount}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!stripe || loading}
                className="cursor-pointer w-full bg-gradient-to-r from-[#3AADB2] to-[#0D777C] hover:bg-teal-600 text-white py-4 rounded-xl font-medium text-lg transition-colors disabled:opacity-50"
              >
                {loading ? "Processing..." : "Make Payment"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// 🔹 Wrap only this component with Elements
export default function PremiumCheckout() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
