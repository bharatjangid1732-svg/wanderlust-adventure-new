import React, { useState } from 'react';
import { Calendar, Users } from 'lucide-react';
import CheckoutButton from '../CheckoutButton';

interface BookingWidgetProps {
    tourId: string;
    pricePerPerson: number;
}

const BookingWidget: React.FC<BookingWidgetProps> = ({ tourId, pricePerPerson }) => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [guests, setGuests] = useState(1);

    const total = pricePerPerson * guests;

    return (
        <div className="bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl p-6 sticky top-24">
            <div className="mb-6">
                <span className="text-3xl font-bold text-white">₹{pricePerPerson}</span>
                <span className="text-zinc-400 ml-2">/ person</span>
            </div>

            <div className="space-y-4 mb-6">
                <div className="flex flex-col space-y-2">
                    <label className="text-sm font-semibold text-zinc-300">Check-in</label>
                    <div className="relative">
                        <input id="start-date" type="date" className="w-full pl-4 pr-10 py-3 border border-white/20 bg-black/50 text-white rounded-xl outline-none focus:border-white focus:ring-1 focus:ring-white transition appearance-none" value={startDate} onChange={e => setStartDate(e.target.value)} />
                        <Calendar onClick={() => (document.getElementById('start-date') as HTMLInputElement)?.showPicker()} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer transition-colors" size={18} />
                    </div>
                </div>
                <div className="flex flex-col space-y-2">
                    <label className="text-sm font-semibold text-zinc-300">Check-out</label>
                    <div className="relative">
                        <input id="end-date" type="date" className="w-full pl-4 pr-10 py-3 border border-white/20 bg-black/50 text-white rounded-xl outline-none focus:border-white focus:ring-1 focus:ring-white transition appearance-none" value={endDate} onChange={e => setEndDate(e.target.value)} />
                        <Calendar onClick={() => (document.getElementById('end-date') as HTMLInputElement)?.showPicker()} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer transition-colors" size={18} />
                    </div>
                </div>

                <div className="flex flex-col space-y-2">
                    <label className="text-sm font-semibold text-zinc-300">Guests</label>
                    <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                        <input type="number" min="1" className="w-full pl-10 pr-3 py-3 border border-white/20 bg-black/50 text-white rounded-xl outline-none focus:border-white focus:ring-1 focus:ring-white transition" value={guests} onChange={e => setGuests(parseInt(e.target.value) || 1)} />
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10 pt-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-zinc-400">₹{pricePerPerson} x {guests} guests</span>
                    <span className="text-white font-medium">₹{total}</span>
                </div>
                <div className="flex justify-between items-center font-bold text-xl mt-4">
                    <span className="text-white">Total</span>
                    <span className="text-white">₹{total}</span>
                </div>
            </div>

            <CheckoutButton tourId={tourId} guests={guests} amount={total} startDate={startDate} endDate={endDate} />
        </div>
    );
};

export default BookingWidget;
