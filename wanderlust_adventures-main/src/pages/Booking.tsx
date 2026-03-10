import { useParams } from "react-router-dom";
import Map from "../components/Map";
import { useState, useEffect } from "react";
import CheckoutButton from "../components/CheckoutButton";
import API from "@/services/api";
import { Destination } from "@/constants/destinations";
import Layout from "../components/layout/Layout";

export default function Booking() {
  const { id } = useParams();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    API.get(`/tours/${id}`)
      .then(res => {
        setDestination({ ...res.data, id: res.data._id });
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-10">Loading...</div>;
  if (!destination) return <div className="p-10">Destination not found</div>;

  const total = guests * Number(destination.price);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto p-6 md:p-12 space-y-6 min-h-screen border-t border-white/10">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-8">{destination.name}</h1>

        <div className="rounded-xl overflow-hidden border border-white/10 shadow-xl mb-8">
          <Map
            lat={destination.latitude}
            lng={destination.longitude}
            name={destination.name}
          />
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-md border border-white/10 p-6 rounded-xl shadow-lg mt-8">
          <h2 className="text-xl font-bold text-white mb-4">Complete Booking Details</h2>
          <div className="mb-6 max-w-sm">
            <label className="block text-sm font-medium text-zinc-400 mb-2">Guests</label>
            <input
              type="number"
              value={guests}
              min={1}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full border border-white/20 bg-black/50 text-white p-3 rounded-lg focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
            />
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-6 mb-6">
            <p className="text-lg text-zinc-400">Total Price</p>
            <p className="text-2xl font-bold text-white">₹{total}</p>
          </div>

          <CheckoutButton tourId={destination.id} guests={guests} amount={total} startDate="" endDate="" />
        </div>
      </div>
    </Layout>
  );
}