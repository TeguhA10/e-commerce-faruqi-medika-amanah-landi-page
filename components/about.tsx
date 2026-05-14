import { Target, Eye, Award, Users, ShieldCheck } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Produk Asli & Berlisensi",
    description: "Semua obat yang kami jual terjamin keasliannya dan memiliki izin BPOM resmi."
  },
  {
    icon: Users,
    title: "Apoteker Profesional",
    description: "Didukung oleh tim apoteker berpengalaman yang siap memberikan konsultasi."
  },
  {
    icon: ShieldCheck,
    title: "Harga Terjangkau",
    description: "Kami menawarkan harga kompetitif tanpa mengorbankan kualitas produk."
  },
]

export function About() {
  return (
    <section id="tentang" className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-primary font-semibold mb-3">Tentang Kami</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
                Apotek Terpercaya untuk Keluarga Indonesia
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                PT Faruqi Medika Amanah adalah apotek yang berkomitmen menyediakan obat-obatan dan produk kesehatan berkualitas dengan harga terjangkau. Kami melayani pembelian langsung di toko maupun layanan antar ke seluruh wilayah untuk memudahkan Anda mendapatkan obat yang dibutuhkan.
              </p>
            </div>

            {/* Vision & Mission */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-background border border-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Visi</h3>
                <p className="text-sm text-muted-foreground">
                  Menjadi apotek pilihan utama masyarakat dengan pelayanan terbaik dan produk berkualitas.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-background border border-border">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Misi</h3>
                <p className="text-sm text-muted-foreground">
                  Memberikan kemudahan akses obat berkualitas dengan harga terjangkau untuk semua kalangan.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground mb-6">Mengapa Pilih Kami?</h3>
            {values.map((value, index) => (
              <div 
                key={index}
                className="flex gap-5 p-6 rounded-2xl bg-background border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-14 h-14 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{value.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
