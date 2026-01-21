import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const journeyData = {
  1: {
    phase: "Phase 1",
    title: "Internal Balance",
    description:
      "Your body starts responding to the treatment. You'll notice improvements in digestion, sleep quality, and energy levels.",
    benefits: [
      "Better Digestion",
      "Improved Sleep",
      "More Energy",
      "Reduced Stress",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=450&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=450&fit=crop",
    science: "Ayurveda",
  },
  2: {
    phase: "Phase 2",
    title: "Scalp Health",
    description:
      "Dandruff reduction begins. Your scalp becomes healthier as follicles start to activate and strengthen.",
    benefits: [
      "Dandruff Reduction",
      "Scalp Nourishment",
      "Follicle Activation",
      "Less Hairfall",
    ],
    beforeImage:
      "https://www.drpraneethclinic.com/wp-content/uploads/19f0ded5.jpg",
    afterImage:
      "https://naturali.co.in/cdn/shop/articles/dandruff.jpg?v=1732512689",

    science: "Dermatology",
  },
  3: {
    phase: "Phase 2",
    title: "Deep Repair",
    description:
      "Hair roots strengthen significantly. Visible reduction in hair fall and improved hair texture.",
    benefits: [
      "Stronger Roots",
      "Less Breakage",
      "Better Texture",
      "Thicker Strands",
    ],
    beforeImage: "/images/month3a.png",
    afterImage: "/images/month3b.png",
    science: "Dermatology",
  },
  4: {
    phase: "Phase 3",
    title: "Regrowth Begins",
    description:
      "New baby hair starts appearing. Your hair density begins to improve visibly.",
    benefits: [
      "Baby Hair Growth",
      "Improved Density",
      "Healthier Scalp",
      "Visible Results",
    ],
    beforeImage: "/images/month4a.png",
    afterImage: "/images/month4b.png",
    science: "Nutrition",
  },
  5: {
    phase: "Phase 3",
    title: "Visible Transformation",
    description:
      "Maximum results achieved. Significant improvement in hair density and overall hair health.",
    benefits: [
      "Full Density",
      "Strong Hair",
      "Lasting Results",
      "Complete Transformation",
    ],
    beforeImage: "/images/month5a.png",
    afterImage: "/images/month5b.png",
    science: "Nutrition",
  },
};

const reviews = [
  {
    name: "Rahul M.",
    rating: 5,
    text: "Saw visible results in just 4 months. My confidence is back!",
    verified: true,
  },
  {
    name: "Priya S.",
    rating: 5,
    text: "Finally something that actually works. Dandruff gone in 2 months.",
    verified: true,
  },
  {
    name: "Amit K.",
    rating: 4,
    text: "Great results, baby hair started growing in month 3.",
    verified: true,
  },
];

export default function TrayaJourney() {
  const [currentMonth, setCurrentMonth] = useState(1);
  const [sliderPosition, setSliderPosition] = useState(50);

  const data = journeyData[currentMonth];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Your Traya Journey
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A 5-month transformation powered by the Three Sciences: Ayurveda,
            Dermatology & Nutrition
          </p>
        </div>

        {/* Timeline - Clickable Numbers */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            {[1, 2, 3, 4, 5].map((month) => {
              const isCompleted = month < currentMonth;
              const isCurrent = month === currentMonth;

              return (
                <button
                  key={month}
                  onClick={() => setCurrentMonth(month)}
                  className={`cursor-pointer transition-all duration-300 flex items-center justify-center font-bold rounded-full ${
                    isCurrent
                      ? "w-14 h-14 md:w-16 md:h-16 bg-[#B4D330] text-gray-900 ring-4 ring-[#B4D330]/30"
                      : isCompleted
                        ? "w-10 h-10 md:w-12 md:h-12 bg-[#B4D330] text-gray-900 hover:scale-110"
                        : "w-10 h-10 md:w-12 md:h-12 bg-gray-100 text-gray-400 border-2 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {month}
                </button>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="relative h-2 bg-gray-200 rounded-lg">
            <div
              className="absolute top-0 left-0 h-full bg-[#B4D330] rounded-lg transition-all duration-300"
              style={{ width: `${((currentMonth - 1) / 4) * 100}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[#B4D330] rounded-full transition-all duration-300"
              style={{ left: `${((currentMonth - 1) / 4) * 100}%` }}
            />
          </div>

          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>Month 1</span>
            <span>Month 5</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left - Info */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="bg-[#B4D330] text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                {data.science}
              </span>
            </div>

            <div>
              <p className="text-gray-500 text-sm uppercase tracking-wide mb-1">
                {data.phase}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                {data.title}
              </h3>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              {data.description}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {data.benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#B4D330] rounded-full" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            <button className="bg-gray-900 text-white px-8 py-4 rounded-md font-bold hover:bg-gray-800 transition-colors">
              START YOUR JOURNEY
            </button>
          </div>

          {/* Right - Before/After Comparison Slider */}
          <div className="space-y-4">
            <div
              className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-[4/3] cursor-ew-resize select-none"
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
            >
              {/* After Image (Background) */}
              <img
                src={data.afterImage}
                alt="After treatment"
                className="absolute inset-0 w-full h-full object-cover"
                draggable="false"
              />

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={data.beforeImage}
                  alt="Before treatment"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    width: `${100 / (sliderPosition / 100)}%`,
                    maxWidth: "none",
                  }}
                  draggable="false"
                />
              </div>

              {/* Slider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize"
                style={{
                  left: `${sliderPosition}%`,
                  transform: "translateX(-50%)",
                }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <div className="flex items-center gap-0.5">
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 bg-gray-900/80 text-white px-3 py-1 rounded-full text-sm font-medium">
                Before
              </div>
              <div className="absolute top-4 right-4 bg-[#B4D330] text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                After
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg">
                <p className="font-bold text-gray-900">Month {currentMonth}</p>
                <p className="text-sm text-gray-600">{data.title}</p>
              </div>
            </div>

            <p className="text-center text-sm text-gray-500">
              Drag the slider to compare before and after results
            </p>
          </div>
        </div>

        {/* Trust Widget - Reviews */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">
            Verified Reviews
          </h4>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className={`w-4 h-4 ${
                        j < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  {'"'}
                  {review.text}
                  {'"'}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">
                    {review.name}
                  </span>
                  {review.verified && (
                    <span className="text-xs text-green-600 flex items-center gap-1">
                      <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                        ✓
                      </span>
                      Verified
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
