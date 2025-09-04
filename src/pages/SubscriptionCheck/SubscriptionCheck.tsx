// // components/SubscriptionCheck.tsx
// import { useState, useEffect, type ReactNode,  } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import { selectUser } from '../../store/Slices/AuthSlice/authSlice';
// import UpgradePrompt from '../../components/UpgradePrompt';

// interface SubscriptionCheckProps {
//   children: ReactNode;
// }

// const SubscriptionCheck = ({ children }: SubscriptionCheckProps) => {
//   const user = useSelector(selectUser);
//   const navigate = useNavigate();
//   const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);

//   useEffect(() => {
//     if (user && user.role !== 'PREMIUM' && user.role !== 'ADMIN') {
//       setShowUpgradePrompt(true);
//     }
//   }, [user]);

//   const handleClosePrompt = () => {
//     setShowUpgradePrompt(false);
//     navigate('/dashboard/package');
//   };

//   if (user && (user.role === 'PREMIUM' || user.role === 'ADMIN')) {
//     return <>{children}</>;
//   }

//   return (
//     <>
//       <UpgradePrompt isOpen={showUpgradePrompt} onClose={handleClosePrompt} />
//       {null}
//     </>
//   );
// };

// export default SubscriptionCheck;



// components/SubscriptionCheck.tsx
import { useState, useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectUser } from '../../store/Slices/AuthSlice/authSlice';
import UpgradePrompt from '../../components/UpgradePrompt';

interface SubscriptionCheckProps {
  children: ReactNode;
}

const SubscriptionCheck = ({ children }: SubscriptionCheckProps) => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);

  useEffect(() => {
    // Show upgrade prompt if user has FREE subscription or no subscription
    if (user && (user.subscriptionName === 'FREE' || !user.subscriptionName)) {
      setShowUpgradePrompt(true);
    }
  }, [user]);

  const handleClosePrompt = () => {
    setShowUpgradePrompt(false);
    navigate('/dashboard/package');
  };

  // Allow access if user has a premium subscription (not FREE)
  if (user && user.subscriptionName && user.subscriptionName !== 'FREE') {
    return <>{children}</>;
  }

  // Also allow ADMIN users regardless of subscription
  if (user && user.role === 'ADMIN') {
    return <>{children}</>;
  }

  return (
    <>
      <UpgradePrompt isOpen={showUpgradePrompt} onClose={handleClosePrompt} />
      {null}
    </>
  );
};

export default SubscriptionCheck;