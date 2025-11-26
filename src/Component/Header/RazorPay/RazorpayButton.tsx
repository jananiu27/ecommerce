import React, { useEffect, useState } from "react";
import { Button } from "@mui/material";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface RazorpayButtonProps {
  amount: number; // Amount in paise
  currency?: string;
}

const RazorpayButton: React.FC<RazorpayButtonProps> = ({ amount, currency }) => {
  // const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    // script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);
  }, []);

  const handlePayment = async () => {
    if (!window.Razorpay) {
      alert("Razorpay SDK not loaded yet!");
      return;
    }

    try {
      // Call backend to create order
      const res = await fetch("http://localhost:5000/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount:amount, currency:currency, }),
      });
      const order = await res.json();

      const options = {
        key: "rzp_test_RjtcTN2S3wmzFa", // Test key here
        amount: order.amount,
        currency: order.currency,
        name: "E Commerce",
        description: "Test Payment",
        order_id: order.id,
        handler:async function (response:any) {
            // This is step 2: send data to backend
          const verify = await fetch("http://localhost:5000/verify-payment", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature
            })
          });
          const verifyResponse = await verify.json();
          if(verifyResponse.status === "success"){
            alert("Payment verified successfully!");
          } else {
            alert("Payment verification failed!");
          }
        },
        modal: {
          ondismiss: () => {
            alert("Payment cancelled");
          },
        },
        theme: {
          color: "#d360f0ff",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Failed to create order");
    }
  };

  return (
    <Button variant="contained" color="success" onClick={handlePayment}>
      Pay
    </Button>
  );
};

export default RazorpayButton;



// RazorpayButton.tsx
// import React from "react";

// declare global {
//   interface Window {
//     Razorpay: any;
//   }
// }

// interface RazorpayButtonProps {
//   amount: number; // Amount in paise (₹1 = 100 paise)
//   currency?: string;
//   name?: string;
//   description?: string;
//   keyId: string; // Your Razorpay Key ID
//   onSuccess?: (response: any) => void;
//   onFailure?: (response: any) => void;
// }

// const RazorpayButton: React.FC<RazorpayButtonProps> = ({
//   amount,
//   currency = "INR",
//   name = "E Commerce",
//   description = "Test Transaction",
//   keyId,
//   onSuccess,
//   onFailure,
// }) => {
//   const handlePayment = () => {
//     if (!window.Razorpay) {
//     alert("Razorpay SDK not loaded. Check your script tag!");
//     return;
//   }

//     const options = {
//       key: keyId,
//       amount: amount, // amount in paise
//       currency,
//       name,
//       description,
//       handler: function (response: any) {
//         console.log("Payment successful", response);
//         if (onSuccess) onSuccess(response);
//       },
//       modal: {
//         ondismiss: function () {
//           console.log("Payment popup closed");
//           if (onFailure) onFailure({ message: "Payment cancelled" });
//         },
//       },
//       theme: {
//         color: "#3399cc",
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   return (
//     <button onClick={handlePayment} className="btn btn-primary">
//       Pay Now
//     </button>
//   );
// };

// export default RazorpayButton;

