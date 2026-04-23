import React, { useMemo, useState } from "react";
import { X, Heart } from "lucide-react";
import { motion } from "framer-motion";

const BRAND = "Perfunora";

const perfumes = [
  // Amouage
  { name: "Enclave", brand: "Amouage", status: "Dostępność do potwierdzenia", volume: "—", notes: "mięta, kardamon, kadzidło, paczula, ambra" },
  { name: "Memoir Man", brand: "Amouage", status: "Dostępność do potwierdzenia", volume: "—", notes: "piołun, bazylia, kadzidło, róża, skóra" },
  { name: "Honour Man", brand: "Amouage", status: "Dostępność do potwierdzenia", volume: "—", notes: "różowy pieprz, elemi, geranium, jaśmin, wetiwer" },
  { name: "Interlude Man", brand: "Amouage", status: "Dostępność do potwierdzenia", volume: "—", notes: "oregano, pieprz, kadzidło, ambra, oud" },
  { name: "Interlude Black Iris", brand: "Amouage", status: "Dostępność do potwierdzenia", volume: "—", notes: "bergamotka, rozmaryn, irys, kadzidło, skóra" },
  { name: "Reflection Man", brand: "Amouage", status: "Dostępność do potwierdzenia", volume: "—", notes: "rozmaryn, neroli, jaśmin, sandałowiec, cedr" },

  // Creed
  { name: "Millesime 1849", brand: "Creed", status: "Dostępność do potwierdzenia", volume: "—", notes: "cytrusy, przyprawy, kwiaty, drewno, piżmo" },
  { name: "Green Irish Tweed", brand: "Creed", status: "Dostępność do potwierdzenia", volume: "—", notes: "werbena, irys, fiołek, sandałowiec, ambra" },
  { name: "Aventus", brand: "Creed", status: "Dostępność do potwierdzenia", volume: "—", notes: "ananas, czarna porzeczka, brzoza, jaśmin, mech dębowy" },
  { name: "Absolu Aventus", brand: "Creed", status: "Dostępność do potwierdzenia", volume: "—", notes: "grejpfrut, ananas, przyprawy, paczula, ambra" },
  { name: "Viking", brand: "Creed", status: "Dostępność do potwierdzenia", volume: "—", notes: "bergamotka, różowy pieprz, lawenda, wetiwer, sandałowiec" },

  // MFK
  { name: "Aqua Vitae Cologne Forte", brand: "MFK", status: "Dostępność do potwierdzenia", volume: "—", notes: "mandarynka, bergamotka, białe kwiaty, piżmo, sandałowiec" },
  { name: "Aqua Vitae", brand: "MFK", status: "Dostępność do potwierdzenia", volume: "—", notes: "cytryna, mandarynka, hedione, wanilia, drzewo gwajakowe" },
  { name: "Grand Soir", brand: "MFK", status: "Dostępność do potwierdzenia", volume: "—", notes: "labdanum, benzoes, ambra, wanilia, tonka" },
  { name: "Aqua Celestia Cologne Forte", brand: "MFK", status: "Dostępność do potwierdzenia", volume: "—", notes: "limonka, mięta, czarna porzeczka, mimoza, piżmo" },
  { name: "Gentle Fluidity Gold", brand: "MFK", status: "Dostępność do potwierdzenia", volume: "—", notes: "kolendra, wanilia, piżmo, nuty drzewne, ambra" },
  { name: "Baccarat Rouge 540 Extrait", brand: "MFK", status: "Dostępność do potwierdzenia", volume: "—", notes: "szafran, gorzki migdał, cedr, jaśmin, ambra" },
  { name: "Oud Satin Mood", brand: "MFK", status: "Dostępność do potwierdzenia", volume: "—", notes: "fiołek, róża, oud, wanilia, benzoes" },

  // Initio
  { name: "Side Effect", brand: "Initio", status: "Dostępność do potwierdzenia", volume: "—", notes: "rum, cynamon, tytoń, wanilia, szafran" },
  { name: "Oud for Greatness", brand: "Initio", status: "Dostępność do potwierdzenia", volume: "—", notes: "szafran, gałka muszkatołowa, lawenda, oud, paczula" },
  { name: "Musk Therapy", brand: "Initio", status: "Dostępność do potwierdzenia", volume: "—", notes: "bergamotka, mandarynka, biała magnolia, czarna porzeczka, piżmo" },
  { name: "Oud for Happiness", brand: "Initio", status: "Dostępność do potwierdzenia", volume: "—", notes: "bergamotka, imbir, lukrecja, cedr, oud" },

  // SHL
  { name: "God of Fire", brand: "SHL", status: "Dostępność do potwierdzenia", volume: "—", notes: "mango, cytryna, imbir, jaśmin, drzewo" },
  { name: "Sand Dance", brand: "SHL", status: "Dostępność do potwierdzenia", volume: "—", notes: "kakao, whisky, ambra, sandałowiec, cedr" },
  { name: "Soleil de Jeddah Mango Kiss", brand: "SHL", status: "Dostępność do potwierdzenia", volume: "—", notes: "mango, cytrusy, osmantus, ambra, wanilia" },

  // YSL
  { name: "Babycat", brand: "YSL", status: "Dostępność do potwierdzenia", volume: "—", notes: "różowy pieprz, elemi, olibanum, wanilia, zamsz" },

  // Parfums de Marly
  { name: "Layton Exclusif", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "bergamotka, migdał, geranium, oud, wanilia" },
  { name: "Herod", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "cynamon, pieprz, tytoń, kadzidło, wanilia" },
  { name: "Althair", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "cynamon, kardamon, wanilia, pralina, bursztyn" },
  { name: "Greenley", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "zielone jabłko, bergamotka, cedr, petitgrain, piżmo" },
  { name: "Layton", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "jabłko, lawenda, fiołek, wanilia, kardamon" },
  { name: "Pegasus", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "bergamotka, heliotrop, migdał, lawenda, wanilia" },
  { name: "Carlisle", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "zielone jabłko, gałka muszkatołowa, róża, paczula, wanilia" },
  { name: "Haltane", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "szałwia, lawenda, szafran, cedr, oud" },
  { name: "Sedley", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "mięta, cytryna, lawenda, rozmaryn, ambroksan" },
  { name: "Oajan", brand: "Parfums de Marly", status: "Dostępność do potwierdzenia", volume: "—", notes: "miód, cynamon, osmantus, benzoes, wanilia" },

  // Xerjoff
  { name: "Naxos", brand: "Xerjoff", status: "Dostępność do potwierdzenia", volume: "—", notes: "lawenda, bergamotka, miód, cynamon, tytoń" },
  { name: "Torino21", brand: "Xerjoff", status: "Dostępność do potwierdzenia", volume: "—", notes: "mięta, cytryna, bazylia, czarna porzeczka, piżmo" },
  { name: "Erba Pura", brand: "Xerjoff", status: "Dostępność do potwierdzenia", volume: "—", notes: "pomarańcza, cytryna, owoce, piżmo, ambra" },
  { name: "Tony Iommi Deified", brand: "Xerjoff", status: "Dostępność do potwierdzenia", volume: "—", notes: "szafran, jabłko, cynamon, skóra, paczula" },
  { name: "Accento", brand: "Xerjoff", status: "Dostępność do potwierdzenia", volume: "—", notes: "ananas, hiacynt, jaśmin, irys, piżmo" },
  { name: "Opera", brand: "Xerjoff", status: "Dostępność do potwierdzenia", volume: "—", notes: "owoce, róża, ylang-ylang, skóra, wanilia" },
  { name: "More Than Words", brand: "Xerjoff", status: "Dostępność do potwierdzenia", volume: "—", notes: "owoce, oud, róża, ambra, kadzidło" },

  // DODATKOWE
  { name: "Oud Wood", brand: "Tom Ford", status: "Dostępny", volume: "30 ml", notes: "kardamon, pieprz, oud, sandałowiec, wanilia" },
  { name: "Neroli Portofino", brand: "Tom Ford", status: "Niedostępny", volume: "—", notes: "bergamotka, neroli, jaśmin, kwiat pomarańczy, ambra" },

  { name: "Angels' Share", brand: "Kilian", status: "Dostępny", volume: "90 ml", notes: "koniak, cynamon, tonka, wanilia, drzewo dębowe" },
  { name: "Black Phantom", brand: "Kilian", status: "Dostępny", volume: "60 ml", notes: "rum, kawa, czekolada, karmel, sandałowiec" },
  { name: "Sunkissed Goddess", brand: "Kilian", status: "Dostępny", volume: "10 ml", notes: "bergamotka, kokos, jaśmin, tiara, wanilia" },

  { name: "Afternoon Swim", brand: "Louis Vuitton", status: "Dostępny", volume: "10 ml", notes: "pomarańcza, bergamotka, mandarynka, imbir, ambra" },
  { name: "Imagination", brand: "Louis Vuitton", status: "Niedostępny", volume: "—", notes: "cytron, bergamotka, herbata, neroli, ambroksan" },
  { name: "Immensity", brand: "Louis Vuitton", status: "Dostępny", volume: "Dużo", notes: "grejpfrut, imbir, ambra, labdanum, drzewo" },
  { name: "City of Stars", brand: "Louis Vuitton", status: "Dostępny", volume: "Mało", notes: "cytryna, czerwona pomarańcza, tiare, piżmo, sandałowiec" },
  { name: "California Dream", brand: "Louis Vuitton", status: "Dostępny", volume: "Mało", notes: "mandarynka, gruszka, ambrette, benzoes, piżmo" },
  { name: "Sun Song", brand: "Louis Vuitton", status: "Dostępny", volume: "50 ml", notes: "kwiat pomarańczy, cytryna, neroli, piżmo, ambra" },
  { name: "Ombre Nomade", brand: "Louis Vuitton", status: "Dostępny", volume: "5 ml", notes: "malina, oud, róża, kadzidło, benzoes" },

  { name: "Hibiscus Mahajad", brand: "Maison Crivelli", status: "Niedostępny", volume: "—", notes: "hibiskus, róża, wanilia, piżmo, skóra" },
  { name: "Oud Maracuja", brand: "Maison Crivelli", status: "Dostępny", volume: "70 ml", notes: "marakuja, róża, oud, szafran, ambra" },

  { name: "Manakara", brand: "Indult", status: "Niedostępny", volume: "—", notes: "liczi, róża, wanilia, czerwone owoce, piżmo" },

  { name: "Blonde Amber", brand: "Clive Christian", status: "Dostępny", volume: "80 ml", notes: "rum, suszone owoce, tytoń, ambra, wanilia" }
];

const statusLabel = (status) => {
  if (status === "Dostępność do potwierdzenia") return "Dostępność do potwierdzenia";
  return status;
};

const sectionVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const NotesTable = ({ notes }) => {
  const parts = notes.split(",").map((n) => n.trim()).filter(Boolean);
  const head = parts.slice(0, 2);
  const heart = parts.slice(2, 4);
  const base = parts.slice(4, 6);

  const rows = [
    { label: "Otwarcie", values: head.length ? head.join(", ") : "—" },
    { label: "Serce", values: heart.length ? heart.join(", ") : "—" },
    { label: "Baza", values: base.length ? base.join(", ") : "—" },
  ];

  return (
    <div className="mt-4">
      <p className="text-sm text-white/50 mb-2">Podstawowe nuty:</p>
      <div className="overflow-hidden rounded-lg border border-white/10">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[110px_1fr] gap-3 border-b border-white/5 px-4 py-3 text-sm last:border-b-0"
          >
            <span className="text-white/50">{row.label}</span>
            <span className="text-white/85">{row.values}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [brandFilter, setBrandFilter] = useState("Wszystkie");
  const [statusFilter, setStatusFilter] = useState("Wszystkie");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("A-Z");

  const toggleFavorite = (p) => {
    const exists = favorites.find((f) => f.name === p.name);
    if (exists) setFavorites(favorites.filter((f) => f.name !== p.name));
    else setFavorites([...favorites, p]);
  };

  const isFav = (p) => favorites.some((f) => f.name === p.name);

  const brands = useMemo(() => [
    "Wszystkie",
    ...Array.from(new Set(perfumes.map((p) => p.brand))).sort(),
  ], []);

  const visiblePerfumes = useMemo(() => {
    const base = showFavorites ? favorites : perfumes;
    const filtered = base.filter((p) => {
      const matchesBrand = brandFilter === "Wszystkie" || p.brand === brandFilter;
      const matchesStatus = statusFilter === "Wszystkie" || p.status === statusFilter;
      const haystack = `${p.name} ${p.brand} ${p.notes}`.toLowerCase();
      const matchesSearch = searchTerm.trim() === "" || haystack.includes(searchTerm.toLowerCase());
      return matchesBrand && matchesStatus && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sortOrder === "A-Z") return a.name.localeCompare(b.name, "pl");
      if (sortOrder === "Z-A") return b.name.localeCompare(a.name, "pl");
      return a.brand.localeCompare(b.brand, "pl") || a.name.localeCompare(b.name, "pl");
    });
  }, [showFavorites, favorites, brandFilter, statusFilter, searchTerm, sortOrder]);

  const grouped = useMemo(() => {
    const map = {};
    visiblePerfumes.forEach((p) => {
      if (!map[p.brand]) map[p.brand] = [];
      map[p.brand].push(p);
    });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b, "pl"));
  }, [visiblePerfumes]);

  return (
    <div className="min-h-screen bg-black text-white font-[Poppins]">
      <section className="px-6 pt-14 pb-8 text-center">
        <h1 className="text-6xl font-[Cormorant_Garamond] text-[#c89a5b] tracking-[0.25em]">
          {BRAND.toUpperCase()}
        </h1>
        <div className="mt-4 h-px w-32 bg-[#c89a5b]/30 mx-auto" />
      </section>

      <section className="max-w-[1100px] mx-auto px-4 pb-6">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <button
            onClick={() => setShowFavorites(false)}
            className={`rounded-full border px-4 py-2 text-sm transition ${!showFavorites ? "border-[#c89a5b]/60 text-[#c89a5b] bg-[#c89a5b]/5" : "border-white/10 text-white/60"}`}
          >
            Katalog
          </button>
          <button
            onClick={() => setShowFavorites(true)}
            className={`rounded-full border px-4 py-2 text-sm transition ${showFavorites ? "border-[#c89a5b]/60 text-[#c89a5b] bg-[#c89a5b]/5" : "border-white/10 text-white/60"}`}
          >
            Ulubione ({favorites.length})
          </button>
        </div>

        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Szukaj zapachu..."
          className="w-full mb-4 rounded-xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none focus:border-[#c89a5b]/40"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)} className="rounded-xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none focus:border-[#c89a5b]/40">
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none focus:border-[#c89a5b]/40">
            <option>Wszystkie</option>
            <option>Dostępny</option>
            <option>Niedostępny</option>
            <option>Dostępność do potwierdzenia</option>
          </select>

          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="rounded-xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none focus:border-[#c89a5b]/40">
            <option value="A-Z">A-Z</option>
            <option value="Z-A">Z-A</option>
            <option value="MARKA">Marka</option>
          </select>
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-4 pb-10 space-y-10">
        {grouped.map(([brand, items]) => (
          <motion.div
            key={brand}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="text-2xl font-[Cormorant_Garamond] text-[#c89a5b] mb-4 tracking-wide border-b border-white/10 pb-2">
              {brand}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((p, i) => (
                <div
                  key={i}
                  onClick={() => setSelected(p)}
                  className="relative cursor-pointer border border-white/10 rounded-xl p-4 bg-[#0f0f0f] transition hover:-translate-y-1 hover:shadow-lg hover:border-[#c89a5b]/40"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(p);
                    }}
                    className="absolute top-3 right-3"
                  >
                    <Heart size={18} className={isFav(p) ? "text-red-500 fill-red-500" : "text-white/40"} />
                  </button>

                  <h3 className="text-lg font-semibold pr-7">{p.name}</h3>
                  <p className="text-xs text-white/40 mt-1">{p.notes}</p>

                  <div className="mt-3 flex justify-between items-center">
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      p.status === "Dostępny" ? "text-green-400 border-green-400/30" :
                      p.status === "Niedostępny" ? "text-red-400 border-red-400/30" :
                      "text-yellow-400 border-yellow-400/30"
                    }`}>
                      {statusLabel(p.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      {selected && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-[#111] p-6 rounded-xl max-w-md w-full relative border border-white/10 shadow-2xl">
            <button onClick={() => setSelected(null)} className="absolute top-3 right-3 text-white/60 hover:text-white transition">
              <X />
            </button>

            <p className="text-[#c89a5b] text-sm">{selected.brand}</p>
            <h2 className="text-2xl font-semibold mb-3">{selected.name}</h2>
            <div className="mb-4 h-px w-full bg-white/10" />
            <NotesTable notes={selected.notes} />
          </div>
        </div>
      )}
    </div>
  );
}
