import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState("Saving booking...");

  useEffect(() => {
    const sessionId = params.get("session_id");

    if (!sessionId) {
      setStatus("Invalid session");
      return;
    }

    fetch("http://localhost:5000/save-booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId }),
    })
      .then(() => setStatus("Booking Confirmed 🎉"))
      .catch(() => setStatus("Booking save failed"));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <h1 className="text-3xl font-bold text-green-600">Payment Successful</h1>
      <p>{status}</p>
    </div>
  );
}