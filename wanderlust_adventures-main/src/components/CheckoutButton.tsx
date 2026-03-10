import API from "@/services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

type Props = {
  tourId: string;
  guests: number;
  amount: number;
  startDate: string;
  endDate: string;
};

export default function CheckoutButton({ tourId, guests, amount, startDate, endDate }: Props) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!startDate || !endDate) {
      toast({ title: "Incomplete details", description: "Please select start and end dates.", variant: "destructive" });
      return;
    }

    try {
      const res = await API.post("/create-checkout-session", {
        tourId,
        guests,
        userId: user._id,
        startDate,
        endDate,
        amount
      });

      // Redirect to Stripe checkout page
      window.location.href = res.data.url;
    } catch (err) {
      console.error("Checkout error:", err);
      toast({ title: "Checkout failed", description: "Could not initiate checkout.", variant: "destructive" });
    }
  };

  return (
    <button
      onClick={handleCheckout}
      className="w-full bg-gradient-to-r from-india-saffron to-india-marigold text-white px-6 py-4 rounded-xl font-bold text-lg hover:shadow-lg transform transition-all active:scale-95"
    >
      Reserve Now
    </button>
  );
}