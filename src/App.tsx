import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import MarketplaceSection from './components/MarketplaceSection';
import CheckoutDrawer, { type CartEntry } from './components/CheckoutDrawer';
import ProblemAndCustomerSection from './components/ProblemAndCustomerSection';
import BusinessAndMarketSection from './components/BusinessAndMarketSection';
import FinancialsSection from './components/FinancialsSection';
import RoadmapAndTeamSection from './components/RoadmapAndTeamSection';
import {
  VENTURE_INFO,
  INITIAL_MARKETPLACE_ITEMS,
  FINANCIALS_DATA,
  ROADMAP_AND_TEAM_DATA,
  MARKET_AND_BUSINESS_DATA,
  type MarketplaceItem,
  type CompletedOrder,
} from './data/pptData';

const STORAGE_KEYS = {
  items: 'campusx_items_v1',
  orders: 'campusx_orders_v1',
  student: 'campusx_verified_student_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [items, setItems] = useState<MarketplaceItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.items, INITIAL_MARKETPLACE_ITEMS)
  );
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, [])
  );
  const [verifiedStudent, setVerifiedStudent] = useState<{
    name: string;
    studentId: string;
  } | null>(() => loadFromStorage(STORAGE_KEYS.student, null));

  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(completedOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedOrders]);

  useEffect(() => {
    try {
      if (verifiedStudent) {
        window.localStorage.setItem(STORAGE_KEYS.student, JSON.stringify(verifiedStudent));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [verifiedStudent]);

  useEffect(() => {
    if (!cartNotice) return;
    const t = window.setTimeout(() => setCartNotice(null), 2600);
    return () => window.clearTimeout(t);
  }, [cartNotice]);

  const totalCartItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToCart = (item: MarketplaceItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setCartNotice(`Added "${item.title}" to Cart`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.id === itemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== itemId));
  };

  const handleListNewItem = (newItem: MarketplaceItem) => {
    setItems((prev) => [newItem, ...prev]);
    setCartNotice(`Published "${newItem.title}" to CampusX Marketplace`);
  };

  const handleAddReview = (
    itemId: string,
    review: { reviewer: string; rating: number; comment: string }
  ) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === itemId ? { ...it, reviews: [review, ...it.reviews] } : it
      )
    );
  };

  const handleCompleteOrder = (order: CompletedOrder) => {
    setCompletedOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <Navbar cartCount={totalCartItems} onOpenCart={() => setIsCartOpen(true)} />

      {/* Subtle Toast Notice on Add to Cart / Listing Published */}
      {cartNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#0F172A] text-white px-4 py-3 rounded-lg shadow-lg border border-white/10 flex items-center gap-4 text-sm"
        >
          <span>{cartNotice}</span>
          {totalCartItems > 0 && (
            <button
              type="button"
              onClick={() => {
                setCartNotice(null);
                setIsCartOpen(true);
              }}
              className="text-xs font-semibold text-[#6EE7B7] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Checkout ({totalCartItems})
            </button>
          )}
        </div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                  <span className="text-[#047857] font-semibold">{VENTURE_INFO.program}</span>
                  <span aria-hidden="true">·</span>
                  <span>{VENTURE_INFO.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{VENTURE_INFO.institution}</span>
                </div>

                <h1
                  className="mt-4 font-bold tracking-tight text-[#0F172A] leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
                >
                  Buy, sell, and exchange books within your campus
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                  {VENTURE_INFO.miniPitch}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#marketplace"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Marketplace</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="#financials"
                    className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#0F172A] border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    View 5% Revenue Model
                  </a>
                </div>
              </div>

              {/* Right Column Focal Panel: PPT Prototype & Monetization Overview */}
              <div className="lg:col-span-5 bg-[#0D2622] text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6EE7B7] font-medium pb-4 border-b border-white/15">
                    <span>CampusX Marketplace Snapshot</span>
                    <span className="font-mono">MITAOE, Pune</span>
                  </div>

                  <p className="mt-5 text-sm text-[#CBD5E1] leading-relaxed">
                    {VENTURE_INFO.uvp}
                  </p>

                  <div className="mt-6 divide-y divide-white/10">
                    {INITIAL_MARKETPLACE_ITEMS.map((item) => (
                      <div
                        key={item.id}
                        className="py-3 flex items-center justify-between gap-3 text-sm"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate">{item.title}</div>
                          <div className="text-xs text-[#94A3B8]">
                            {item.category} · {item.condition}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-mono font-semibold text-[#6EE7B7] tabular-nums">
                            ₹{item.price}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(item)}
                            className="text-[11px] text-[#CBD5E1] hover:text-white underline underline-offset-2 cursor-pointer"
                          >
                            Quick Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#CBD5E1]">
                  <span>Online Payment &amp; Cash on Pickup (COD)</span>
                  <span className="font-mono text-[#6EE7B7] font-semibold">5% Commission</span>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Key PPT Metrics Strip */}
            <div className="mt-12 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums">
                  {ROADMAP_AND_TEAM_DATA.viabilityIndex}
                </div>
                <div className="mt-1 text-xs text-[#64748B]">Venture Viability Index</div>
              </div>
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#047857] tabular-nums">
                  {FINANCIALS_DATA.commissionRatePercent}%
                </div>
                <div className="mt-1 text-xs text-[#64748B]">
                  Commission per Successful Transaction
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums">
                  {FINANCIALS_DATA.year1PnL.breakEvenMonth}
                </div>
                <div className="mt-1 text-xs text-[#64748B]">
                  Break-Even Month (₹
                  {FINANCIALS_DATA.year1PnL.marketplaceCommissionRevenue.toLocaleString('en-IN')}{' '}
                  Yr 1 Rev)
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums">
                  {MARKET_AND_BUSINESS_DATA.marketSize.tam.value}
                </div>
                <div className="mt-1 text-xs text-[#64748B]">
                  TAM · {MARKET_AND_BUSINESS_DATA.marketSize.growthRate}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Interactive Marketplace & Commission Ledger */}
        <MarketplaceSection
          items={items}
          onAddToCart={handleAddToCart}
          onListNewItem={handleListNewItem}
          onAddReview={handleAddReview}
          verifiedStudent={verifiedStudent}
          onVerifyStudent={setVerifiedStudent}
          completedOrders={completedOrders}
        />

        {/* Problem Statement, Analysis, Target Customers, Persona Sanket, JTBD & GOOTB */}
        <ProblemAndCustomerSection />

        {/* Solution Design, Benefits, Market Size, Lean Canvas, Competitors, Macro & GTM */}
        <BusinessAndMarketSection />

        {/* Revenue Model, Unit Economics, Year 1 P&L Simulator & 3-Year Projections */}
        <FinancialsSection />

        {/* Viability Assessment, 12-Month Roadmap, Team, Mentor & Footer */}
        <RoadmapAndTeamSection />
      </main>

      {/* Zepto/Swiggy-style Online Payment + Cash on Campus Pickup Checkout Drawer */}
      <CheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        verifiedStudent={verifiedStudent}
        onCompleteOrder={handleCompleteOrder}
      />
    </div>
  );
}
