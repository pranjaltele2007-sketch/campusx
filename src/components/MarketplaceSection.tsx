import { useState, useMemo, type FormEvent } from 'react';
import {
  Search,
  Plus,
  ShieldCheck,
  MessageSquare,
  Star,
  X,
  ArrowRight,
  BookOpen,
  FileText,
  FlaskConical,
} from 'lucide-react';
import {
  type MarketplaceItem,
  type ItemCategory,
  type ConditionTag,
  type CompletedOrder,
  PROTOTYPE_CATEGORIES,
  HOW_IT_WORKS_STEPS,
  FINANCIALS_DATA,
} from '../data/pptData';

interface MarketplaceSectionProps {
  items: MarketplaceItem[];
  onAddToCart: (item: MarketplaceItem) => void;
  onListNewItem: (item: MarketplaceItem) => void;
  onAddReview: (itemId: string, review: { reviewer: string; rating: number; comment: string }) => void;
  verifiedStudent: { name: string; studentId: string } | null;
  onVerifyStudent: (student: { name: string; studentId: string }) => void;
  completedOrders: CompletedOrder[];
}

function ItemVisual({ item }: { item: MarketplaceItem }) {
  const Icon =
    item.category === 'Books'
      ? BookOpen
      : item.category === 'Notes & Study Material'
        ? FileText
        : FlaskConical;

  return (
    <div className="relative w-full aspect-[4/3] bg-[#F1F5F9] flex flex-col items-center justify-center p-6 border-b border-[#E2E8F0] overflow-hidden">
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.045] text-[#0F172A]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${item.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${item.id})`} />
      </svg>

      <div className="relative z-10 w-28 h-36 bg-white border border-[#CBD5E1] rounded-md shadow-xs flex flex-col justify-between p-3.5">
        <div className="flex items-center justify-between text-[#047857]">
          <Icon className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[10px] font-medium text-[#64748B] tracking-wider">
            {item.listingType.toUpperCase()}
          </span>
        </div>
        <div className="my-auto">
          <div className="font-mono text-lg font-semibold text-[#0F172A] tracking-tight leading-none">
            {item.codeLabel}
          </div>
          <div className="mt-1.5 h-px w-8 bg-[#047857]" />
        </div>
        <div className="text-[10px] text-[#64748B] truncate">{item.category}</div>
      </div>
    </div>
  );
}

export default function MarketplaceSection({
  items,
  onAddToCart,
  onListNewItem,
  onAddReview,
  verifiedStudent,
  onVerifyStudent,
  completedOrders,
}: MarketplaceSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ItemCategory>('All');
  const [showListModal, setShowListModal] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [activeItem, setActiveItem] = useState<MarketplaceItem | null>(null);
  const [messageSentTo, setMessageSentTo] = useState<string | null>(null);
  const [contactMessage, setContactMessage] = useState('');

  // List new item form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ItemCategory>('Books');
  const [newCondition, setNewCondition] = useState<ConditionTag>('Used - Good');
  const [newPrice, setNewPrice] = useState('200');
  const [newListingType, setNewListingType] = useState<'Buy' | 'Exchange'>('Buy');

  // Verify student ID form state
  const [studentNameInput, setStudentNameInput] = useState(verifiedStudent?.name ?? '');
  const [studentIdInput, setStudentIdInput] = useState(verifiedStudent?.studentId ?? '');
  const [verifyError, setVerifyError] = useState('');

  // Review state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.condition.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, searchQuery, selectedCategory]);

  const parsedPrice = Number(newPrice) || 0;
  const previewCommission = Math.round(parsedPrice * 0.05 * 100) / 100;
  const previewSellerPayout = Math.max(0, parsedPrice - previewCommission);

  const ledgerStats = useMemo(() => {
    const totalGmv = completedOrders.reduce((acc, o) => acc + o.subtotal, 0);
    const totalCommission = completedOrders.reduce((acc, o) => acc + o.commissionEarned, 0);
    const onlineCount = completedOrders.filter((o) => o.paymentMethod === 'Online Payment').length;
    const codCount = completedOrders.filter(
      (o) => o.paymentMethod === 'Cash on Campus Pickup (COD)'
    ).length;
    return { totalGmv, totalCommission, onlineCount, codCount };
  }, [completedOrders]);

  const handleVerifySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!studentNameInput.trim() || !studentIdInput.trim()) {
      setVerifyError('Enter both your student name and MITAOE Student ID.');
      return;
    }
    setVerifyError('');
    onVerifyStudent({
      name: studentNameInput.trim(),
      studentId: studentIdInput.trim().toUpperCase(),
    });
    setShowVerifyModal(false);
  };

  const handleListSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || parsedPrice <= 0) return;

    const words = newTitle.trim().split(/\s+/);
    const codeLabel =
      words.length >= 2
        ? (words[0].slice(0, 2) + words[1].slice(0, 2)).toUpperCase()
        : newTitle.trim().slice(0, 4).toUpperCase();

    const created: MarketplaceItem = {
      id: `item-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      condition: newCondition,
      price: parsedPrice,
      seller: verifiedStudent ? `${verifiedStudent.name} (${verifiedStudent.studentId})` : 'Campus student',
      listingType: newListingType,
      verifiedSeller: Boolean(verifiedStudent),
      codeLabel,
      reviews: [],
    };
    onListNewItem(created);
    setNewTitle('');
    setNewPrice('200');
    setShowListModal(false);
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeItem || !reviewComment.trim()) return;
    onAddReview(activeItem.id, {
      reviewer: verifiedStudent ? verifiedStudent.name : 'MITAOE Student',
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewComment('');
    setReviewRating(5);
  };

  const currentActiveItem = activeItem ? items.find((i) => i.id === activeItem.id) ?? activeItem : null;

  return (
    <section id="marketplace" className="py-20 bg-white border-y border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Action Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
              Live Campus Marketplace · 5% Commission Revenue Engine
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Buy, sell, and exchange within MITAOE
            </h2>
            <p className="mt-3 text-[#475569] leading-relaxed">
              Browse verified student listings, list unused semester books or essentials, and pay via{' '}
              <strong className="font-semibold text-[#0F172A]">Online Payment</strong> or{' '}
              <strong className="font-semibold text-[#0F172A]">Cash on Campus Pickup (COD)</strong>.
              Every completed transaction earns CampusX a{' '}
              <span className="font-mono font-medium text-[#047857]">5%</span> marketplace commission.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowVerifyModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#CBD5E1] text-[#0F172A] bg-white hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
              <span>
                {verifiedStudent
                  ? `Verified: ${verifiedStudent.studentId}`
                  : 'Verify Student ID'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowListModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>List an Item</span>
            </button>
          </div>
        </div>

        {/* Search & PPT Category Filter Bar */}
        <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books, notes, college essentials..."
              aria-label="Search marketplace listings"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#047857] focus:bg-white transition-colors"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg"
            role="tablist"
            aria-label="Filter by category"
          >
            {(['All', ...PROTOTYPE_CATEGORIES.map((c) => c.name)] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Prototype Category Descriptions (Strictly from Slide 14 & 21) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pb-8 border-b border-[#E2E8F0]">
          {PROTOTYPE_CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                selectedCategory === cat.name
                  ? 'border-[#047857] bg-[#047857]/[0.03]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
              }`}
            >
              <div className="text-sm font-semibold text-[#0F172A]">{cat.name}</div>
              <div className="text-xs text-[#64748B] mt-0.5">{cat.subtitle}</div>
            </button>
          ))}
        </div>

        {/* Listings Grid (Exact PPT Prototype items + student-listed items) */}
        <div className="mt-8">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center border border-[#E2E8F0] rounded-xl bg-[#F8FAFC]">
              <p className="text-sm font-medium text-[#0F172A]">No matching campus listings found.</p>
              <p className="text-xs text-[#64748B] mt-1">
                Try another category or list an item from your semester collection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-[#047857] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const commission = Math.round(item.price * 0.05 * 100) / 100;
                return (
                  <article
                    key={item.id}
                    className="group bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#CBD5E1]"
                  >
                    <ItemVisual item={item} />

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-[#64748B]">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.condition}</span>
                      </div>

                      <h3 className="mt-1.5 text-lg font-semibold text-[#0F172A] leading-snug">
                        {item.title}
                      </h3>

                      <div className="mt-2 flex items-center gap-2 text-xs text-[#475569]">
                        <span>Seller: {item.seller}</span>
                        {item.verifiedSeller && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#047857] font-medium">Verified Student</span>
                          </>
                        )}
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-end justify-between gap-4">
                        <div>
                          <div className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                            ₹{item.price}
                          </div>
                          <div className="text-xs text-[#64748B] font-mono tabular-nums mt-0.5">
                            5% platform commission: ₹{commission.toFixed(2)}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveItem(item);
                              setMessageSentTo(null);
                              setContactMessage('');
                            }}
                            className="px-3 py-2 text-xs font-medium text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToCart(item)}
                            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* How CampusX Works (Strictly Slide 21) */}
        <div className="mt-16 pt-12 border-t border-[#E2E8F0]">
          <h3 className="text-xl font-bold text-[#0F172A]">How CampusX Works</h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((s) => (
              <div key={s.step} className="pt-4 border-t border-[#CBD5E1]">
                <span className="font-mono text-xs font-semibold text-[#047857]">{s.step}</span>
                <h4 className="mt-1.5 text-base font-semibold text-[#0F172A]">{s.title}</h4>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Platform Commission & Revenue Ledger (Demonstrates how CampusX earns money per PPT) */}
        <div className="mt-14 rounded-xl bg-[#0D2622] text-white p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/15">
            <div>
              <p className="text-xs font-medium text-[#6EE7B7] tracking-wide">
                Live Revenue Tracker · Marketplace &amp; Commission Model (5%)
              </p>
              <h3 className="mt-1 text-2xl font-bold text-white">
                CampusX Commission Earnings Ledger
              </h3>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                Every checkout (Online Payment or Cash on Campus Pickup) automatically records the
                5% platform commission toward the Year 1 revenue goal of ₹
                {FINANCIALS_DATA.year1PnL.marketplaceCommissionRevenue.toLocaleString('en-IN')}.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 shrink-0">
              <div>
                <div className="text-xs text-[#94A3B8]">Orders Completed</div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums">
                  {completedOrders.length}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#94A3B8]">Total GMV</div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums">
                  ₹{ledgerStats.totalGmv.toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#6EE7B7]">5% Commission Earned</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#6EE7B7] tabular-nums">
                  ₹{ledgerStats.totalCommission.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#94A3B8]">Online / COD Split</div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums">
                  {ledgerStats.onlineCount} / {ledgerStats.codCount}
                </div>
              </div>
            </div>
          </div>

          {completedOrders.length === 0 ? (
            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#CBD5E1]">
              <span>
                No transactions placed yet. Add any book or lab coat above and complete checkout
                with Online Payment or Cash on Campus Pickup (COD) to see CampusX earn its 5%
                commission live.
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6EE7B7] whitespace-nowrap shrink-0">
                <span>Unit of sale: 5% per successful transaction</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-xs text-[#94A3B8]">
                    <th className="py-2.5 pr-4 font-medium">Order ID</th>
                    <th className="py-2.5 pr-4 font-medium">Student Buyer</th>
                    <th className="py-2.5 pr-4 font-medium">Payment Mode</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Order Value</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Seller Payout (95%)</th>
                    <th className="py-2.5 font-medium text-right text-[#6EE7B7]">
                      CampusX 5% Revenue
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 font-mono text-xs tabular-nums">
                  {completedOrders.map((order) => (
                    <tr key={order.orderId}>
                      <td className="py-3 pr-4 text-white">{order.orderId}</td>
                      <td className="py-3 pr-4 font-sans text-[#E2E8F0]">
                        {order.buyerName} ({order.studentId})
                      </td>
                      <td className="py-3 pr-4 font-sans text-[#CBD5E1]">{order.paymentMethod}</td>
                      <td className="py-3 pr-4 text-right text-white">₹{order.subtotal.toFixed(2)}</td>
                      <td className="py-3 pr-4 text-right text-[#CBD5E1]">
                        ₹{order.sellerPayout.toFixed(2)}
                      </td>
                      <td className="py-3 text-right font-semibold text-[#6EE7B7]">
                        +₹{order.commissionEarned.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Verify Student ID Modal */}
      {showVerifyModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-modal-title"
        >
          <div className="bg-white rounded-xl border border-[#E2E8F0] w-full max-w-md p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="verify-modal-title" className="text-xl font-bold text-[#0F172A]">
                  Student ID Verification
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Build trust and prevent fake profiles across MITAOE, Pune.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowVerifyModal(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleVerifySubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="student-name" className="block text-xs font-medium text-[#334155] mb-1.5">
                  Full Student Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  required
                  value={studentNameInput}
                  onChange={(e) => setStudentNameInput(e.target.value)}
                  placeholder="e.g. Sanket"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                />
              </div>
              <div>
                <label htmlFor="student-id" className="block text-xs font-medium text-[#334155] mb-1.5">
                  MITAOE Student ID / PRN
                </label>
                <input
                  id="student-id"
                  type="text"
                  required
                  value={studentIdInput}
                  onChange={(e) => setStudentIdInput(e.target.value)}
                  placeholder="e.g. MITAOE-IT-2026"
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                />
              </div>
              {verifyError && <p className="text-xs text-red-600">{verifyError}</p>}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowVerifyModal(false)}
                  className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer"
                >
                  Verify Student Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List New Item Modal */}
      {showListModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="list-modal-title"
        >
          <div className="bg-white rounded-xl border border-[#E2E8F0] w-full max-w-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="list-modal-title" className="text-xl font-bold text-[#0F172A]">
                  List a Book or College Essential
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Upload item details and price for fellow students on campus.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowListModal(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleListSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="item-title" className="block text-xs font-medium text-[#334155] mb-1.5">
                  Item Title
                </label>
                <input
                  id="item-title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Data Structures Notes or Scientific Calculator"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="item-category" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Category
                  </label>
                  <select
                    id="item-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ItemCategory)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:border-[#047857]"
                  >
                    {PROTOTYPE_CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="item-condition" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Condition Tag
                  </label>
                  <select
                    id="item-condition"
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value as ConditionTag)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:border-[#047857]"
                  >
                    <option value="Like New">Like New</option>
                    <option value="Used - Very Good">Used - Very Good</option>
                    <option value="Used - Good">Used - Good</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="item-price" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Price (INR ₹)
                  </label>
                  <input
                    id="item-price"
                    type="number"
                    min="10"
                    max="10000"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1.5">
                    Listing Type
                  </label>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#F1F5F9] rounded-lg">
                    {(['Buy', 'Exchange'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setNewListingType(type)}
                        className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          newListingType === type
                            ? 'bg-white text-[#0F172A] shadow-xs'
                            : 'text-[#475569]'
                        }`}
                      >
                        {type === 'Buy' ? 'Sell' : 'Exchange'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Transparent 5% Commission Preview */}
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5 text-xs">
                <div className="flex justify-between text-[#475569]">
                  <span>Buyer Pays</span>
                  <span className="font-mono tabular-nums text-[#0F172A]">
                    ₹{parsedPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#047857] font-medium">
                  <span>CampusX Commission (5%)</span>
                  <span className="font-mono tabular-nums">-₹{previewCommission.toFixed(2)}</span>
                </div>
                <div className="pt-1.5 border-t border-[#E2E8F0] flex justify-between font-semibold text-[#0F172A]">
                  <span>You Receive on Successful Transaction</span>
                  <span className="font-mono tabular-nums">₹{previewSellerPayout.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowListModal(false)}
                  className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Item Details, Contact Seller & Ratings/Reviews Modal */}
      {currentActiveItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <div className="bg-white rounded-xl border border-[#E2E8F0] w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
              <div>
                <div className="text-xs text-[#64748B]">
                  {currentActiveItem.category} · {currentActiveItem.condition}
                </div>
                <h3 id="detail-modal-title" className="mt-1 text-2xl font-bold text-[#0F172A]">
                  {currentActiveItem.title}
                </h3>
                <div className="mt-1 text-sm text-[#475569]">
                  Seller: {currentActiveItem.seller}{' '}
                  {currentActiveItem.verifiedSeller ? '· Verified Student' : ''}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close item details"
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                  ₹{currentActiveItem.price}
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  Secure campus pickup at MITAOE · Online or COD available
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(currentActiveItem);
                  setActiveItem(null);
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
              >
                Add to Cart
              </button>
            </div>

            {/* Buyer-Seller Communication */}
            <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
              <h4 className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                <span>Contact Seller for Safe Campus Pickup</span>
              </h4>
              {messageSentTo === currentActiveItem.id ? (
                <p className="mt-2 text-sm text-[#047857] font-medium">
                  Message sent to {currentActiveItem.seller}. Arrange your safe campus pickup at
                  MITAOE campus.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!contactMessage.trim()) return;
                    setMessageSentTo(currentActiveItem.id);
                    setContactMessage('');
                  }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Ask about condition or campus pickup time..."
                    className="flex-1 px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold bg-[#0F172A] text-white rounded-lg hover:bg-[#1E293B] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Send
                  </button>
                </form>
              )}
            </div>

            {/* Ratings & Reviews (Slide 15 Key Feature) */}
            <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
              <h4 className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                <Star className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                <span>Student Ratings &amp; Reviews ({currentActiveItem.reviews.length})</span>
              </h4>

              {currentActiveItem.reviews.length > 0 && (
                <div className="mt-3 space-y-3">
                  {currentActiveItem.reviews.map((r, idx) => (
                    <div key={idx} className="pb-3 border-b border-[#F1F5F9] text-sm">
                      <div className="flex items-center justify-between text-xs text-[#64748B]">
                        <span className="font-medium text-[#0F172A]">{r.reviewer}</span>
                        <span className="font-mono">{r.rating}/5</span>
                      </div>
                      <p className="mt-1 text-[#475569]">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="mt-3 space-y-2.5">
                <div className="flex items-center gap-3 text-xs text-[#475569]">
                  <span>Your Rating:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setReviewRating(n)}
                        className={`px-2 py-1 rounded border text-xs font-mono cursor-pointer ${
                          reviewRating === n
                            ? 'border-[#047857] bg-[#047857] text-white'
                            : 'border-[#CBD5E1] text-[#475569]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Write feedback about this listing or seller..."
                    className="flex-1 px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#047857]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium border border-[#CBD5E1] text-[#0F172A] rounded-lg hover:bg-[#F8FAFC] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Post
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
