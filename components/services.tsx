import { Store, Truck, Clock, Shield, CreditCard, Headphones } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Store,
    title: "Beli Langsung di Toko",
    description: "Kunjungi apotek kami dan dapatkan obat yang Anda butuhkan dengan konsultasi langsung dari apoteker.",
  },
  {
    icon: Truck,
    title: "Layanan Antar Obat",
    description: "Pesan obat dari rumah, kami antar ke lokasi Anda dengan cepat dan aman ke seluruh area.",
  },
  {
    icon: Clock,
    title: "Pengiriman Cepat",
    description: "Pesanan diproses segera dan diantar dalam waktu yang singkat ke alamat tujuan.",
  },
  {
    icon: Shield,
    title: "Obat Asli & Terjamin",
    description: "Semua produk dijamin asli, memiliki izin BPOM, dan disimpan sesuai standar penyimpanan obat.",
  },
  {
    icon: CreditCard,
    title: "Pembayaran Mudah",
    description: "Bayar dengan tunai, transfer bank, atau berbagai metode pembayaran digital.",
  },
  {
    icon: Headphones,
    title: "Konsultasi Apoteker",
    description: "Tim apoteker kami siap membantu konsultasi kebutuhan obat dan kesehatan Anda.",
  },
]

export function Services() {
  return (
    <section id="layanan" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-semibold mb-3">Layanan Kami</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Beli atau Pesan Antar, Semudah Itu
          </h2>
          <p className="text-muted-foreground">
            Kami memberikan kemudahan dalam mendapatkan obat yang Anda butuhkan
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
