// app/about/page.tsx
'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import TicketModal from '@/components/TicketModal';

interface TicketData {
  ticketType: string;
  quantity: number;
  visitDate: string;
  total: number;
  purchaseDate: string; // ເພື່ອສະແດງວັນທີຊື້
}

export default function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ticketInfo, setTicketInfo] = useState<TicketData | null>(null);

  // ອ່ານຂໍ້ມູນປີ້ຈາກ localStorage ເມື່ອໂຫຼດໜ້າ
  useEffect(() => {
    const savedTicket = localStorage.getItem('kuangsi_ticket');
    if (savedTicket) {
      try {
        setTicketInfo(JSON.parse(savedTicket));
      } catch (e) {
        console.error('Error parsing saved ticket', e);
      }
    }
  }, []);

  const formatMoney = (money: number) => {
    return money.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
  };

  const handleTicketPurchased = (newTicket: TicketData) => {
    // ເກັບໃນ localStorage
    localStorage.setItem('kuangsi_ticket', JSON.stringify(newTicket));
    // ອັບເດດ state
    setTicketInfo(newTicket);
    // ປິດ modal
    setIsModalOpen(false);
  };

  const clearTicket = () => {
    localStorage.removeItem('kuangsi_ticket');
    setTicketInfo(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-teal-50 to-blue-100">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/3.jpg"
            alt="ນ້ຳຕົກກວາງຊີ ນ້ຳສີຟ້າເຂົ້າເຫຼືອງສວຍງາມ"
            fill
            className="object-cover brightness-75"
            priority
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">ນ້ຳຕົກກວາງຊີ (Tat Kuang Si)</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            ນ້ຳຕົກທີ່ສວຍງາມທີ່ສຸດໃນ ຫຼວງພະບາງ ດ້ວຍນ້ຳສີຟ້າເຂົ້າເຫຼືອງ ແລະ ບ່ອນລອຍນ້ຳ ທຳມະຊາດ
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* ... ສ່ວນປະຫວັດສາດ, ຂໍ້ມູນເຂົ້າ, ການເດີນທາງ, Tips ຄືເກົ່າ ... */}

        {/* Call to Action ຫຼື ສະແດງປີ້ */}
        <section className="text-center py-12">
          {ticketInfo ? (
            // ສະແດງຖ້າຊື້ແລ້ວ
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg mx-auto">
              <h2 className="text-3xl font-bold text-teal-700 mb-6">
                ປີ້ຂອງທ່ານ (ຊື້ແລ້ວ!)
              </h2>
              
              <div className="text-left space-y-3 mb-6">
                <p><strong>ປະເພດ:</strong> {ticketInfo.ticketType === 'foreigner' ? 'ຕ່າງປະເທດ' : 'ຊາວລາວ/ເດັກ'}</p>
                <p><strong>ຈຳນວນ:</strong> {ticketInfo.quantity} ໃບ</p>
                <p><strong>ວັນທີເຂົ້າຊົມ:</strong> {ticketInfo.visitDate || 'ບໍ່ກຳນົດ'}</p>
                <p><strong>ລວມເງິນ:</strong> {formatMoney(ticketInfo.total)} ກີບ</p>
                <p><strong>ວັນທີຊື້:</strong> {ticketInfo.purchaseDate}</p>
              </div>

              <p className="text-teal-600 font-medium mb-6">
                ເມື່ອໄປເຖິງ → ໄປທີ່ຕູ້ຂາຍປີ້ທີ່ບ່ອນຈອດລົດໃຫຍ່ (parking lot)  
                ສະແດງ QR code ຫຼື ປີ້ນີ້ໃຫ້ພະນັກງານ scan
              </p>

              {/* ປຸ່ມຍົກເລີກປີ້ (ສຳລັບທົດສອບ) */}
              <button
                onClick={clearTicket}
                className="bg-red-100 hover:bg-red-200 text-red-700 font-medium py-2 px-6 rounded-lg transition"
              >
                ຍົກເລີກປີ້ (ທົດສອບ)
              </button>
            </div>
          ) : (
            // ສະແດງຖ້າຍັງບໍ່ຊື້
            <>
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-10 rounded-full text-xl transition"
              >
                ຊື້ປີ້ອອນໄລນ໌ເຂົ້ານ້ຳຕົກກວາງຊີ
              </button>
              <p className="mt-6 text-gray-600">
                ມາສຳຜັດຄວາມງາມຂອງນ້ຳຕົກກວາງຊີ ທີ່ຫຼວງພະບາງກັນເດີ້! 🌊
              </p>
            </>
          )}
        </section>
      </div>

      <TicketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formatMoney={formatMoney}
        onPurchaseSuccess={handleTicketPurchased}  // ເພີ່ມ prop ນີ້
      />
    </main>
  );
}