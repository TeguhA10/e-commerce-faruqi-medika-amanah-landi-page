import Link from "next/link"
import { Facebook, Instagram, MessageCircle } from "lucide-react"

const footerLinks = {
  company: [
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Visi & Misi", href: "#tentang" },
    { label: "Blog Kesehatan", href: "#blog" },
    { label: "Hubungi Kami", href: "#kontak" },
  ],
  services: [
    { label: "Beli Langsung", href: "#layanan" },
    { label: "Pesan Antar", href: "#layanan" },
    { label: "Konsultasi Apoteker", href: "#layanan" },
    { label: "Cek Ketersediaan", href: "#kontak" },
  ],
  products: [
    { label: "Obat Resep", href: "#produk" },
    { label: "Obat Bebas", href: "#produk" },
    { label: "Vitamin & Suplemen", href: "#produk" },
    { label: "Produk Kesehatan", href: "#produk" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">FM</span>
              </div>
              <div>
                <p className="font-bold text-background">PT Faruqi Medika Amanah</p>
              </div>
            </Link>
            <p className="text-background/70 text-sm mb-6 max-w-sm leading-relaxed">
              Apotek terpercaya yang menyediakan obat-obatan dan produk kesehatan berkualitas. Beli langsung atau pesan antar ke lokasi Anda.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Layanan</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Produk</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} PT Faruqi Medika Amanah. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-6 text-sm text-background/50">
            <Link href="#" className="hover:text-background transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="hover:text-background transition-colors">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
