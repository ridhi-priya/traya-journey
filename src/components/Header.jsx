import { Menu, MessageCircle, ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-bold text-gray-900">
          Traya.
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* CTA Button */}
          <button className="bg-gray-900 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-md text-sm md:text-base font-bold hover:bg-gray-800 transition-colors">
            TAKE THE HAIR TEST <span className="text-xs align-super">TM</span>
          </button>

          {/* Icons */}
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-gray-900" />
          </button>

          <button className="p-2 hover:bg-black/5 rounded-full transition-colors relative">
            <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-gray-900" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>

          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <Menu className="w-5 h-5 md:w-6 md:h-6 text-gray-900" />
          </button>
        </div>
      </div>
    </header>
  );
}
