import { useState, type FormEvent } from 'react';
import { X, CreditCard, Banknote, CheckCircle2, Trash2, Plus, Minus } from 'lucide-react';
import {
  type MarketplaceItem,
  type PaymentMethod,
  type CompletedOrder,
  FINANCIALS_DATA,
} from '../data/pptData';

export interface CartEntry {
  item: MarketplaceItem;
  quantity: number;
}

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  verifiedStudent: { name: string; studentId: string } | null;
  onCompleteOrder: (order: CompletedOrder) => void;
}

export default function CheckoutDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  verifiedStudent,
  onCompleteOrder,
}: CheckoutDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Online Payment');
  const [buyerName, setBuyerName] = useState(verifiedStudent?.name ?? '');
  const [studentId, setStudentId] = useState(verifiedStudent?.studentId ?? '');
  const [pickupPoint, setPickupPoint] = useState('MITAOE Campus Library / Main Gate');
  const [upiId, setUpiId] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<CompletedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const commissionRate = FINANCIALS_DATA.commissionRatePercent / 100; // 5% per PPT
  const commissionEarned = Math.round(subtotal * commissionRate * 100) / 100;
  const sellerPayout = Math.round((subtotal - commissionEarned) * 100) / 100;
  const variableCost = subtotal > 0 ? FINANCIALS_DATA.variableCostPerTransaction : 0; // ₹5 per transaction (Slide 33/34)
  const netContribution = Math.round((commissionEarned - variableCost) * 100) / 100;

  const effectiveName = buyerName || verifiedStudent?.name || '';
  const effectiveStudentId = studentId || verifiedStudent?.studentId || '';

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!effectiveName.trim() || !effectiveStudentId.trim()) {
      setFormError('Enter your name and college Student ID for secure campus pickup.');
      return;
    }
    if (paymentMethod === 'Online Payment' && !upiId.trim()) {
      setFormError('Enter your UPI ID or reference to complete Online Payment.');
      return;
    }

    setFormError('');
    const order: CompletedOrder = {
      orderId: `CX-${Math.floor(1000 + Math.random() * 9000)}`,
      items: cart.map((c) => ({
        title: c.item.title,
        price: c.item.price,
        quantity: c.quantity,
      })),
      subtotal,
      commissionRate: FINANCIALS_DATA.commissionRatePercent,
      commissionEarned,
      sellerPayout,
      variableCost,
      netContribution,
      paymentMethod,
      buyerName: effectiveName.trim(),
      studentId: effectiveStudentId.trim().toUpperCase(),
      pickupPoint: pickupPoint.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onCompleteOrder(order);
    setConfirmedOrder(order);
    setUpiId('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-drawer-title"
    >
      <div className="w-full max-w-lg bg-white h-full flex flex-col border-l border-[#E2E8F0]">
        <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
          <div>
            <h2 id="checkout-drawer-title" className="text-xl font-bold text-[#0F172A]">
              CampusX Checkout
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Online Payment or Cash on Campus Pickup (COD) · 5% Marketplace Commission
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close checkout drawer"
            className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-[#047857]/[0.06] border border-[#047857]/25">
                <div className="flex items-center gap-2 text-[#047857] font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Order {confirmedOrder.orderId} Confirmed</span>
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  Ready for secure campus pickup at <strong>{confirmedOrder.pickupPoint}</strong>.
                  This transaction has been added to the live CampusX Commission Earnings Ledger.
                </p>
              </div>

              <div className="space-y-3 text-sm border-t border-[#E2E8F0] pt-4">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Buyer</span>
                  <span className="font-medium text-[#0F172A]">
                    {confirmedOrder.buyerName} ({confirmedOrder.studentId})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Payment Method</span>
                  <span className="font-medium text-[#0F172A]">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Amount Paid by Buyer</span>
                  <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                    ₹{confirmedOrder.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#047857]">
                  <span className="font-medium">CampusX Commission (5%)</span>
                  <span className="font-mono font-semibold tabular-nums">
                    ₹{confirmedOrder.commissionEarned.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Seller Payout (95%)</span>
                  <span className="font-mono text-[#0F172A] tabular-nums">
                    ₹{confirmedOrder.sellerPayout.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Est. Variable Cost (Slide 34)</span>
                  <span className="font-mono text-[#64748B] tabular-nums">
                    ₹{confirmedOrder.variableCost.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg cursor-pointer"
              >
                Back to Marketplace
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-semibold text-[#0F172A]">Your campus cart is empty</p>
              <p className="mt-1 text-sm text-[#64748B]">
                Add Engineering Mathematics, C++ Programming, Lab Coat, or any student-listed item
                to test CampusX checkout and 5% commission earning.
              </p>
            </div>
          ) : (
            <form id="campusx-checkout-form" onSubmit={handlePlaceOrder} className="space-y-6">
              {/* Cart Items */}
              <div className="divide-y divide-[#E2E8F0]">
                {cart.map(({ item, quantity }) => (
                  <div key={item.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0F172A] truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#64748B]">
                        {item.condition} · ₹{item.price}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center border border-[#CBD5E1] rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="p-1.5 text-[#475569] hover:text-[#0F172A] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-mono tabular-nums">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="p-1.5 text-[#475569] hover:text-[#0F172A] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="p-1.5 text-[#64748B] hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment Mode Selection (Online vs COD Campus Pickup) */}
              <div className="pt-4 border-t border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#0F172A] mb-2.5">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Online Payment')}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'Online Payment'
                        ? 'border-[#047857] bg-[#047857]/[0.05]'
                        : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                      <CreditCard className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                      <span>Online Payment</span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Instant UPI / Card settlement with automatic 5% commission split.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash on Campus Pickup (COD)')}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'Cash on Campus Pickup (COD)'
                        ? 'border-[#047857] bg-[#047857]/[0.05]'
                        : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                      <Banknote className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                      <span>Cash on Pickup (COD)</span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Pay cash at MITAOE campus pickup; 5% commission logged on verified ID.
                    </p>
                  </button>
                </div>
              </div>

              {/* Student Pickup & Payment Verification Details */}
              <div className="space-y-3.5 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-medium text-[#334155] mb-1">
                      Student Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={effectiveName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Sanket"
                      className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-sid" className="block text-xs font-medium text-[#334155] mb-1">
                      MITAOE Student ID
                    </label>
                    <input
                      id="checkout-sid"
                      type="text"
                      required
                      value={effectiveStudentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="e.g. MITAOE-2026"
                      className="w-full px-3 py-2 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-pickup" className="block text-xs font-medium text-[#334155] mb-1">
                    Secure Campus Pickup Point
                  </label>
                  <select
                    id="checkout-pickup"
                    value={pickupPoint}
                    onChange={(e) => setPickupPoint(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:border-[#047857]"
                  >
                    <option value="MITAOE Campus Library / Main Gate">
                      MITAOE Campus Library / Main Gate
                    </option>
                    <option value="MITAOE Sports Ground">MITAOE Sports Ground</option>
                    <option value="MITAOE Student Canteen / Notice Board">
                      MITAOE Student Canteen / Notice Board
                    </option>
                  </select>
                </div>

                {paymentMethod === 'Online Payment' && (
                  <div>
                    <label htmlFor="checkout-upi" className="block text-xs font-medium text-[#334155] mb-1">
                      UPI ID (for Online Settlement)
                    </label>
                    <input
                      id="checkout-upi"
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="student@upi"
                      className="w-full px-3 py-2 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                    />
                  </div>
                )}

                {formError && <p className="text-xs text-red-600">{formError}</p>}
              </div>

              {/* Exact PPT Unit Economics & Commission Breakdown */}
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs">
                <div className="font-semibold text-[#0F172A] pb-1.5 border-b border-[#E2E8F0]">
                  Transaction &amp; CampusX Revenue Split
                </div>
                <div className="flex justify-between text-[#334155]">
                  <span>Total Amount Paid by Buyer</span>
                  <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#047857] font-medium">
                  <span>CampusX Revenue (5% Commission)</span>
                  <span className="font-mono tabular-nums">₹{commissionEarned.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#475569]">
                  <span>Seller Receives (95%)</span>
                  <span className="font-mono tabular-nums">₹{sellerPayout.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span>Est. Variable Payment/Support Cost (PPT Slide 34)</span>
                  <span className="font-mono tabular-nums">₹{variableCost.toFixed(2)}</span>
                </div>
                <div className="pt-1.5 border-t border-[#E2E8F0] flex justify-between font-semibold text-[#0F172A]">
                  <span>Net Platform Contribution</span>
                  <span className="font-mono tabular-nums">
                    {netContribution >= 0 ? `₹${netContribution.toFixed(2)}` : `-₹${Math.abs(netContribution).toFixed(2)}`}
                  </span>
                </div>
              </div>
            </form>
          )}
        </div>

        {!confirmedOrder && cart.length > 0 && (
          <div className="px-6 py-4 border-t border-[#E2E8F0] bg-white">
            <button
              type="submit"
              form="campusx-checkout-form"
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
            >
              {paymentMethod === 'Online Payment'
                ? `Pay ₹${subtotal.toFixed(2)} Online`
                : `Confirm COD Order (₹${subtotal.toFixed(2)} at Pickup)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
