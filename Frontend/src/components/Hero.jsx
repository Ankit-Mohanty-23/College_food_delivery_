import { useCart } from "../context/CartContext";
import { useRef, useState } from "react";

export default function Hero() {
  const { setIsOpen, orderCount } = useCart();
  const burgerRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = burgerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setRotate({ x: -dy * 22, y: dx * 22 });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-cream min-h-[calc(100vh-64px)] flex items-center pt-2 sm:pt-0"
    >
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,#F5EAD8_0%,#FDF6EE_70%)] pointer-events-none" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-brand-amber/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 pb-4 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: Text */}
          <div className="animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-bold px-4 py-1.5 rounded-full mb-4 sm:mb-6">
              <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse-dot" />
              Now delivering to all hostels
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-brand-dark leading-[1.1] mb-3 sm:mb-5">
              Hungry between
              <br />
              <span className="text-brand-accent">lectures?</span>
              <br />
              We&apos;ve got you.
            </h1>

            <p className="text-brand-dark/60 text-base sm:text-lg mb-6 sm:mb-8 max-w-md leading-relaxed">
              Hot meals delivered to your hostel room in under 30 mins. No mess,
              no stress. Curated for the modern student.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-6 sm:mb-10">
              <button
                onClick={scrollToMenu}
                className="btn-primary text-base px-8 py-3.5"
              >
                Order Now →
              </button>
              <button
                onClick={scrollToMenu}
                className="btn-outline text-base px-8 py-3.5"
              >
                Browse Menu
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3">
              {/* Avatar stack */}
              <div className="flex -space-x-3">
                {["🧑‍🎓", "👩‍🎓", "🧑‍💻", "👩‍💻", "🧑‍🔬"].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-cream-dark to-cream-darker border-2 border-white flex items-center justify-center text-base shadow-sm"
                    style={{ zIndex: 5 - i }}
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-brand-dark font-bold text-sm">
                  <span
                    key={orderCount}
                    className="inline-block animate-counter-pop text-brand-accent font-black"
                  >
                    {orderCount.toLocaleString("en-IN")}+
                  </span>{" "}
                  students ordered this week
                </p>
                <p className="text-brand-dark/50 text-xs">
                  ⭐ 4.8 rated · 98% on-time delivery
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: 3D Burger + Symmetric Food Cards */}
          <div
            className="relative flex items-center justify-center h-[340px] sm:h-[460px] lg:h-[520px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* ── Central 3D Burger ── */}
            <div
              ref={burgerRef}
              className="relative z-10 flex items-center justify-center"
              style={{ perspective: "900px" }}
            >
              {/* Glow ring behind burger */}
              <div
                className="absolute w-52 h-52 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(234,88,12,0.22) 0%, transparent 70%)",
                  filter: "blur(18px)",
                }}
              />
              {/* 3D tilt wrapper */}
              <div
                style={{
                  transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                  transition: "transform 0.12s ease-out",
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
              >
                {/* Burger layers – stacked divs for 3-D depth illusion */}
                <div className="flex flex-col items-center gap-[3px] select-none -mt-24">
                  {/* Top bun */}
                  <div
                    className="w-48 h-12 sm:w-56 sm:h-16 rounded-t-[50%] rounded-b-xl flex items-end justify-center pb-1 shadow-xl relative"
                    style={{
                      background:
                        "linear-gradient(180deg,#d97706 0%,#b45309 100%)",
                    }}
                  >
                    {/* sesame seeds */}
                    {["14%", "32%", "52%", "72%", "88%"].map((l, i) => (
                      <span
                        key={i}
                        className="absolute w-2.5 h-1.5 bg-amber-100 rounded-full opacity-80"
                        style={{ left: l, top: "8px" }}
                      />
                    ))}
                  </div>
                  {/* Lettuce */}
                  <div
                    className="w-52 h-3 sm:w-60 sm:h-4 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg,#84cc16,#65a30d,#84cc16)",
                    }}
                  />
                  {/* Cheese */}
                  <div
                    className="w-48 h-3 sm:w-56 sm:h-4 rounded-sm"
                    style={{
                      background: "linear-gradient(90deg,#fbbf24,#f59e0b)",
                    }}
                  />
                  {/* Patty */}
                  <div
                    className="w-44 h-8 sm:w-52 sm:h-10 rounded-xl shadow-inner"
                    style={{
                      background:
                        "linear-gradient(180deg,#78350f 0%,#451a03 100%)",
                    }}
                  />
                  {/* Tomato */}
                  <div
                    className="w-48 h-3 sm:w-56 sm:h-4 rounded-sm"
                    style={{
                      background: "linear-gradient(90deg,#ef4444,#dc2626)",
                    }}
                  />
                  {/* Bottom bun */}
                  <div
                    className="w-44 h-8 sm:w-52 sm:h-10 rounded-b-[40%] rounded-t-xl shadow-xl"
                    style={{
                      background:
                        "linear-gradient(180deg,#d97706 0%,#92400e 100%)",
                    }}
                  />
                  {/* Shadow under burger */}
                  <div
                    className="w-40 h-5 rounded-full mt-1 opacity-25"
                    style={{ background: "#78350f", filter: "blur(8px)" }}
                  />
                </div>
              </div>
            </div>

            {/* ── Delivery badge ── */}
            <div className="absolute bottom-12 sm:bottom-[-2px] right-6 bg-brand-dark text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse-dot" />
              Avg. 27 min delivery
            </div>
          </div>
        </div>
      </div>

      {/* Offers strip */}
      <div
        id="offers"
        className="absolute bottom-0 left-0 right-0 bg-brand-dark py-3 px-6 flex items-center justify-center gap-8 overflow-x-auto scroll-mt-10"
      >
        <p className="text-white/80 text-xs font-medium whitespace-nowrap text-center">
          🎉 Use <span className="text-brand-amber font-black">STUDENT20</span>{" "}
          for 20% off your first order
        </p>
      </div>
    </section>
  );
}
