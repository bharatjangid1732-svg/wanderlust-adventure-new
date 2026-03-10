import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
import mongoose from "mongoose";
import Booking from "./models/Booking.js";
import Tour from "./models/Tour.js";
import authRoutes from "./routes/auth.js";
import tourRoutes from "./routes/tours.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tours", tourRoutes);

/* =============================
   MongoDB Connection
============================= */
mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

mongoose.connection.once("open", () => {
  console.log("MongoDB connected");
});

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_51PxyZ1PxyZ");

/* =============================
   CREATE CHECKOUT SESSION
============================= */
app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const { tourId, guests, userId, startDate, endDate, amount } = req.body;

    let tour = null;
    if (mongoose.Types.ObjectId.isValid(tourId)) {
      tour = await Tour.findById(tourId);
    }

    const name = tour ? tour.name : "Wanderlust Adventure";
    const image = tour ? tour.image : "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80";
    const unitPrice = tour ? tour.price : (amount / guests);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: name,
              images: [image],
            },
            unit_amount: Math.round(unitPrice * 100), // INR paise
          },
          quantity: guests,
        },
      ],
      mode: "payment",

      metadata: {
        userId: userId.toString(),
        tourId: tourId.toString(),
        guests: guests.toString(),
        startDate: startDate ? new Date(startDate).toISOString() : new Date().toISOString(),
        endDate: endDate ? new Date(endDate).toISOString() : new Date().toISOString()
      },

      success_url:
        "http://localhost:8081/payment-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:8081/cancel",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Stripe session creation failed" });
  }
});

/* =============================
   SAVE BOOKING AFTER SUCCESS
============================= */
app.post("/save-booking", async (req, res) => {
  try {
    const { sessionId } = req.body;

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    const existing = await Booking.findOne({ sessionId });
    if (existing) return res.json({ success: true, message: "Already saved" });

    await Booking.create({
      sessionId,
      userId: session.metadata.userId,
      tourId: session.metadata.tourId,
      guests: Number(session.metadata.guests),
      startDate: new Date(session.metadata.startDate),
      endDate: new Date(session.metadata.endDate),
      amount: session.amount_total / 100,
      email: session.customer_details?.email,
      status: 'paid'
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Booking save failed" });
  }
});

/* =============================
   GET BOOKINGS BY USER
============================= */
app.get("/bookings/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).populate('tourId').sort({
      createdAt: -1,
    });

    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

/* =============================
   GET ALL BOOKINGS
============================= */
app.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().populate('tourId').populate('userId').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
