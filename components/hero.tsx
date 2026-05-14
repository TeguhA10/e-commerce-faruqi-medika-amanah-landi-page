import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Pill, Truck, Store } from "lucide-react"

export function Hero() {
  return (
    <section id="beranda" className="relative pt-20 lg:pt-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Shield className="w-4 h-4" />
              Apotek Terpercaya
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight text-balance">
              Obat Berkualitas,{" "}
              <span className="text-primary">Harga Terjangkau</span>{" "}
              untuk Kesehatan Anda
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              PT Faruqi Medika Amanah menyediakan berbagai obat-obatan dan produk kesehatan berkualitas. Beli langsung di toko kami atau pesan antar ke lokasi Anda.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                <Store className="w-4 h-4" />
                Kunjungi Toko
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Truck className="w-4 h-4" />
                Pesan Antar
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Store className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Beli Langsung</p>
                  <p className="text-sm text-muted-foreground">Di toko kami</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Antar Kemana Saja</p>
                  <p className="text-sm text-muted-foreground">Cepat & aman</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-4 rounded-2xl bg-card shadow-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Pill className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Obat Lengkap & Terjamin</h3>
                  <p className="text-muted-foreground text-sm">Produk asli dengan izin BPOM</p>
                </div>
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-lg p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Truck className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Gratis Ongkir</p>
                <p className="text-xs text-muted-foreground">Min. pembelian Rp100rb</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
