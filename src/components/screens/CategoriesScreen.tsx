"use client";

const categories = [
  {
    key: "jeux-video",
    label: "Video Games",
    icon: "fa-gamepad",
    color: "#4A90D9",
    desc: "PS5, Xbox, Nintendo, PC Games",
    count: "10+ products",
  },
  {
    key: "consoles",
    label: "Consoles",
    icon: "fa-desktop",
    color: "#7BB3E8",
    desc: "PS5, Xbox, Switch, Steam Deck",
    count: "8+ products",
  },
  {
    key: "accessoires",
    label: "Gaming Accessories",
    icon: "fa-headset",
    color: "#FF6B6B",
    desc: "Controllers, Headsets, Keyboards",
    count: "10+ products",
  },
  {
    key: "construction",
    label: "Construction Sets",
    icon: "fa-cubes",
    color: "#F59E0B",
    desc: "LEGO, MEGA, Building Sets",
    count: "8+ products",
  },
  {
    key: "figurines",
    label: "Figurines",
    icon: "fa-chess-knight",
    color: "#10B981",
    desc: "Funko Pop, Hot Toys, Bandai",
    count: "8+ products",
  },
  {
    key: "jouets",
    label: "Toys & Games",
    icon: "fa-puzzle-piece",
    color: "#8B5CF6",
    desc: "Plush, RC Cars, Board Games",
    count: "10+ products",
  },
];

interface Props {
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile") => void;
  openCategory: (cat: string, label: string) => void;
}

export default function CategoriesScreen({ openCategory }: Props) {
  return (
    <div className="bg-[#F0F7FF] min-h-screen">
      {/* Header */}
      <div className="bg-white px-5 py-5 shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">Categories</h1>
        <p className="text-xs text-gray-400 mt-0.5">Browse all product categories</p>
      </div>

      <div className="px-4 py-4 space-y-3">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => openCategory(cat.key, cat.label)}
            className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: cat.color + "15" }}
            >
              <i
                className={`fa-solid ${cat.icon} text-2xl`}
                style={{ color: cat.color }}
              ></i>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-800 text-sm">{cat.label}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{cat.desc}</p>
              <span className="text-[10px] text-[#4A90D9] font-semibold mt-1 inline-block">
                {cat.count}
              </span>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-300 text-sm"></i>
          </button>
        ))}
      </div>
    </div>
  );
}
