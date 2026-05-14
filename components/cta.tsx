import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, Store, Truck } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="relative rounded-3xl bg-primary overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.1)_0%,_transparent_50%)]" />
          
          <div className="relative p-8 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 text-balance">
              Butuh Obat? Kami Siap Melayani!
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 leading-relaxed">
              Kunjungi toko kami langsung atau pesan via WhatsApp untuk layanan antar obat ke lokasi Anda. Cepat, mudah, dan terpercaya.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button size="lg" variant="secondary" className="gap-2">
                <MessageCircle className="w-4 h-4" />
                Pesan via WhatsApp
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Store className="w-4 h-4" />
                Lokasi Toko
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-foreground/70 text-sm">
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4" />
                Beli Langsung di Toko
              </div>
              <div className="hidden sm:block w-1 h-1 rounded-full bg-primary-foreground/30" />
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4" />
                Antar Ke Mana Saja
              </div>
              <div className="hidden sm:block w-1 h-1 rounded-full bg-primary-foreground/30" />
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +62 812-3456-7890
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
