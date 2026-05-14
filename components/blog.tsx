import { Calendar, ArrowRight, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "Tips Menjaga Kesehatan di Musim Hujan",
    excerpt: "Musim hujan sering membawa berbagai penyakit. Simak tips menjaga kesehatan dan obat-obatan yang perlu disiapkan di rumah.",
    author: "Tim Medis FMA",
    date: "8 Mei 2026",
    category: "Tips Kesehatan",
    image: "/blog/musim-hujan.jpg",
  },
  {
    id: 2,
    title: "Mengenal Vitamin dan Suplemen yang Tepat untuk Anda",
    excerpt: "Tidak semua vitamin cocok untuk semua orang. Pelajari cara memilih vitamin dan suplemen sesuai kebutuhan tubuh Anda.",
    author: "Tim Medis FMA",
    date: "5 Mei 2026",
    category: "Edukasi",
    image: "/blog/vitamin.jpg",
  },
  {
    id: 3,
    title: "Cara Menyimpan Obat dengan Benar di Rumah",
    excerpt: "Penyimpanan obat yang salah bisa mengurangi efektivitasnya. Ketahui cara menyimpan obat yang benar agar tetap aman dikonsumsi.",
    author: "Tim Medis FMA",
    date: "1 Mei 2026",
    category: "Tips Kesehatan",
    image: "/blog/simpan-obat.jpg",
  },
]

export function Blog() {
  return (
    <section id="blog" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Artikel Kesehatan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Blog & Informasi Terbaru
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dapatkan informasi kesehatan terkini, tips menjaga kesehatan, dan edukasi 
            seputar obat-obatan dari tim ahli kami.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card 
              key={post.id} 
              className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-video bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-4xl text-primary/30 font-bold">FMA</span>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {post.author}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link 
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center text-primary font-medium text-sm hover:gap-2 transition-all"
                >
                  Baca Selengkapnya
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/blog">
              Lihat Semua Artikel
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
