import { Pill, Heart, Baby, Sparkles, Leaf, Thermometer } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  {
    icon: Pill,
    title: "Obat Resep & Generik",
    items: ["Obat Resep Dokter", "Obat Generik", "Antibiotik", "Obat Kronis"],
  },
  {
    icon: Thermometer,
    title: "Obat Bebas",
    items: ["Obat Demam", "Obat Flu & Batuk", "Obat Maag", "Obat Sakit Kepala"],
  },
  {
    icon: Heart,
    title: "Vitamin & Suplemen",
    items: ["Multivitamin", "Vitamin C & D", "Suplemen Tulang", "Omega 3"],
  },
  {
    icon: Sparkles,
    title: "Produk Kesehatan",
    items: ["Masker Medis", "Hand Sanitizer", "Plester & Perban", "Termometer"],
  },
  {
    icon: Baby,
    title: "Kebutuhan Ibu & Bayi",
    items: ["Susu Formula", "Vitamin Ibu Hamil", "Popok Bayi", "Perawatan Bayi"],
  },
  {
    icon: Leaf,
    title: "Obat Herbal",
    items: ["Jamu Tradisional", "Herbal Alami", "Minyak Angin", "Suplemen Herbal"],
  },
]

export function Products() {
  return (
    <section id="produk" className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-semibold mb-3">Kategori Produk</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Obat Lengkap untuk Kebutuhan Anda
          </h2>
          <p className="text-muted-foreground">
            Tersedia berbagai jenis obat dan produk kesehatan dengan kualitas terjamin
          </p>
        </div>

        {/* Product Categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Butuh obat tertentu? Hubungi kami untuk ketersediaan produk.
          </p>
          <Button size="lg">
            Tanya Ketersediaan Obat
          </Button>
        </div>
      </div>
    </section>
  )
}
