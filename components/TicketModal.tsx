// components/TicketModal.tsx
'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';  // ← ແກ້ import ແບບນີ້

interface TicketData {
  ticketType: string;
  quantity: number;
  visitDate: string;
  total: number;
  purchaseDate: string;
}

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  formatMoney: (money: number) => string;
  onPurchaseSuccess?: (ticket: TicketData) => void;
}

export default function TicketModal({
  isOpen,
  onClose,
  formatMoney,
  onPurchaseSuccess,
}: TicketModalProps) {
  const [ticketType, setTicketType] = useState('foreigner');
  const [quantity, setQuantity] = useState(1);
  const [visitDate, setVisitDate] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const pricePerTicket = ticketType === 'foreigner' ? 60000 : 20000;
  const total = pricePerTicket * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    setIsSuccess(true);

    if (onPurchaseSuccess) {
      const purchaseDate = new Date().toLocaleDateString('lo-LA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
      onPurchaseSuccess({
        ticketType,
        quantity,
        visitDate,
        total,
        purchaseDate,
      });
    }
  };

  const handleCancel = () => {
    setShowConfirm(false);
  };

  const handleClose = () => {
    setShowConfirm(false);
    setIsSuccess(false);
    onClose();
  };

  // ຂໍ້ມູນໃນ QR
  const qrValue = JSON.stringify({
    type: ticketType,
    qty: quantity,
    date: visitDate,
    total,
    purchased: new Date().toISOString(),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="absolute inset-0" onClick={handleClose}></div>

      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 p-6 md:p-8">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl"
          onClick={handleClose}
        >
          ×
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-teal-700 mb-4">
              ຊື້ປີ້ສຳເລັດແລ້ວ!
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              ຂອບໃຈທີ່ໄດ້ສະໜັບສະໜູນນ້ຳຕົກກວາງຊີ 🌊
            </p>

            {/* QR Code */}
            <div className="my-6 flex justify-center">
              <QRCodeSVG
                value={qrValue}
                size={200}
                level="H"
                fgColor="#0d9488"
                bgColor="#ffffff"
              />
            </div>

            <p className="text-md text-gray-600 mb-4 font-medium">
              ສະແກນ QR code ນີ້ທີ່ຕູ້ຂາຍປີ້ (ບ່ອນຈອດລົດໃຫຍ່) ເພື່ອເຂົ້າເຂດນ້ຳຕົກ
            </p>

            <p className="text-md text-gray-600 mb-6">
              ລາຍລະອຽດ: {quantity} ໃບ ({ticketType === 'foreigner' ? 'ຕ່າງປະເທດ' : 'ຊາວລາວ/ເດັກ'})  
              ວັນທີ: {visitDate || 'ບໍ່ກຳນົດ'}  
              ລວມ: {formatMoney(total)} ກີບ
            </p>

            <button
              onClick={handleClose}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-lg transition"
            >
              ປິດ
            </button>
          </div>
        ) : showConfirm ? (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-teal-800 mb-6">
              ຢືນຢັນການຊື້ປີ້
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              ທ່ານຕ້ອງການຊື້ປີ້ {quantity} ໃບ ລວມ {formatMoney(total)} ກີບ ແມ່ນບໍ່?
            </p>
            <div className="flex justify-center gap-6">
              <button
                onClick={handleCancel}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-8 rounded-lg transition"
              >
                ຍົກເລີກ
              </button>
              <button
                onClick={handleConfirm}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-lg transition"
              >
                ຕົກລົງ
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-teal-800 mb-6 text-center">
              ຊື້ປີ້ເຂົ້ານ້ຳຕົກກວາງຊີ (ອອນໄລນ໌)
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">ປະເພດປີ້</label>
                <select
                  value={ticketType}
                  onChange={(e) => setTicketType(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="foreigner">ຜູ້ໃຫຍ່ / ຊາວຕ່າງປະເທດ (60,000 ກີບ)</option>
                  <option value="lao">ຊາວລາວ / ເດັກນ້ອຍ (20,000 ກີບ)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">ຈຳນວນໃບ</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">ວັນທີເຂົ້າຊົມ</label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>

              <div className="text-center text-xl font-bold text-teal-700">
                ລວມເງິນ: {formatMoney(total)} ກີບ
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                ຢືນຢັນການຊື້
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-4">
              ຈະເຊື່ອມກັບ Stripe ສຳລັບການຈ່າຍເງິນໃນອະນາຄົດ
            </p>
          </>
        )}
      </div>
    </div>
  );
}