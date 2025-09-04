import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, Transition } from "@headlessui/react";
import { useSelector } from "react-redux";
import { selectUser } from "../store/Slices/AuthSlice/authSlice";

interface UpgradePromptProps {
  isOpen: boolean;
  onClose: () => void;
}

const UpgradePrompt = ({ isOpen, onClose }: UpgradePromptProps) => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();

  const features = [
    "Access to exclusive community",
    "Premium content and resources",
    "Priority support",
    "Advanced analytics",
  ];

  const handleUpgrade = () => {
    onClose();
    navigate("/dashboard/package");
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40  bg-opacity-10 " />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex justify-between items-center mb-4">
                  <Dialog.Title
                    as="h3"
                    className="text-lg md:text-2xl font-medium leading-6 text-teal-600"
                  >
                    Upgrade to Premium
                  </Dialog.Title>
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-500 text-2xl"
                    onClick={onClose}
                  >
                    ×
                  </button>
                </div>

                <div className="mt-2">
                  <p className="text-sm md:text-md text-gray-500">
                    Your current subscription:{" "}
                    <span className="font-medium">
                      {user?.subscriptionName || "FREE"}
                    </span>
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Upgrade to access the exclusive community features.
                  </p>

                  <div className="mt-6">
                    <h4 className="text-sm md:text-xl font-medium text-teal-600">
                      Premium includes:
                    </h4>
                    <ul role="list" className="mt-4 space-y-2">
                      {features.map((feature) => (
                        <li key={feature} className="flex items-center">
                          <span className="text-green-500 text-lg mr-2">✓</span>
                          <span className="text-sm text-gray-500">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex justify-between">
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
                    onClick={onClose}
                  >
                    Maybe later
                  </button>
                  <button
                    style={{
                      background:
                        "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                    }}
                    type="button"
                    className="inline-flex justify-center rounded-md   px-4 py-2 text-sm font-medium text-white  focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    onClick={handleUpgrade}
                  >
                    Upgrade Now
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default UpgradePrompt;
