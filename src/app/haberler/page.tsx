import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import {
    Newspaper,
    Calendar,
    MapPin,
    Users,
    Star,
    Trophy,
    Heart,
    ArrowRight,
    Clock,
    Tag
} from 'lucide-react'

export default function HaberlerPage() {
    const news = [
        {
            id: 1,
            title: "Altınyıldız İstanbul Spor Kulübü Artık Soul Entertainment Sahasında!",
            excerpt: "Altınyıldız İstanbul Spor Kulübü olarak, sporcularımıza en iyi imkânları sunmak için önemli bir adım attık. Bundan böyle antrenmanlarımızı modern altyapısı ve geniş imkânlarıyla öne çıkan Soul Entertainment Spor Kompleksi sahasında gerçekleştiriyoruz.",
            content: "Profesyonel zemin, yüksek tavan, güçlü aydınlatma ve konforlu izleyici alanları ile sporcularımızın gelişimine katkı sağlayacak bu tesiste, hedefimiz daha yüksek başarılar elde etmek. Yeni sahamızda hem çocuklarımızın hem de velilerimizin kendilerini güvende ve ayrıcalıklı hissetmeleri bizim için en büyük mutluluk.",
            date: "2024-09-15",
            category: "Tesis",
            image: "/images/soul-entertainment.jpg",
            featured: true
        },
        {
            id: 2,
            title: "Yeni Sezon Başladı",
            excerpt: "Altınyıldız İstanbul Spor Kulübü'nde yeni sezon heyecanı başladı! Sporcularımız, yoğun antrenman programıyla hem fiziksel hem de mental olarak gelişimlerine devam ediyor.",
            content: "Hedefimiz; Türkiye Voleybol Federasyonu liglerinde başarıyla mücadele eden, aynı zamanda okul hayatında da disiplinli ve başarılı gençler yetiştirmek. Akademik Destek ve Spor Dengesi: Altınyıldız İstanbul Spor Kulübü, sporcularının sadece sahada değil, derslerinde de başarılı olması için velilerle birlikte planlı bir süreç yürütüyor.",
            date: "2024-09-01",
            category: "Sezon",
            image: "/images/yeni-sezon.jpg",
            featured: false
        },
        {
            id: 3,
            title: "Velilerimize Teşekkür",
            excerpt: "Altınyıldız İstanbul Spor Kulübü olarak en büyük gücümüz ailelerimizdir. Her maçta, her antrenmanda yanımızda olan, çocuklarına destek veren velilerimize gönülden teşekkür ediyoruz.",
            content: "Birlikte büyüyor, birlikte güçleniyoruz. Çünkü biz büyük bir aileyiz! Velilerimizin desteği olmadan bu başarıları elde edemezdik. Onların güveni ve desteği bizim için en değerli hazine.",
            date: "2024-08-20",
            category: "Teşekkür",
            image: "/images/veliler.jpg",
            featured: false
        },
        {
            id: 4,
            title: "Altınyıldız İstanbul Spor Kulübü 21. Yılında",
            excerpt: "Altınyıldız İstanbul Spor Kulübü, 21. yılında yüzlerce sporcuyu çatısı altında buluşturmaya devam ediyor. Kurulduğumuz günden bu yana binlerce çocuğa spor sevgisi aşılayan kulübümüz, disiplin, takım ruhu ve başarı değerlerini nesilden nesile aktarıyor.",
            content: "Bugün geldiğimiz noktada; yalnızca sahada değil, ailelerin güveninde ve sporcularımızın karakterinde de iz bırakan bir kulüp olmanın gururunu yaşıyoruz. Altınyıldız İstanbul Spor Kulübü olarak önümüzdeki yıllarda da daha büyük hedeflere koşmaya devam edeceğiz.",
            date: "2024-08-01",
            category: "Kurumsal",
            image: "/images/21-yil.jpg",
            featured: false
        }
    ]

    const events = [
        {
            title: "Hazırlık Maçı – Atakspor Kulübü vs Altınyıldız SK",
            date: "20 Eylül Cumartesi",
            time: "16:00",
            location: "Soul Entertainment Spor Kompleksi",
            teams: "2014 A & 2014 B",
            type: "Maç"
        },
        {
            title: "Küçük A Takımı Maçı – TVF İstanbul Ligi",
            date: "22 Eylül Pazartesi",
            time: "19:30",
            location: "TVF İstanbul Ligi",
            teams: "Küçük A Takımı",
            type: "Lig Maçı"
        }
    ]

    const categories = ["Tümü", "Tesis", "Sezon", "Teşekkür", "Kurumsal", "Maç"]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-altinyildiz-pink-50 via-altinyildiz-gold-50 to-altinyildiz-purple-50 dark:from-altinyildiz-pink-900/20 dark:via-altinyildiz-gold-900/20 dark:to-altinyildiz-purple-900/20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium bg-altinyildiz-pink-100 text-altinyildiz-pink-800 dark:bg-altinyildiz-pink-900/20 dark:text-altinyildiz-pink-300 mb-6">
                            <Newspaper className="w-4 h-4 mr-2" />
                            HABERLER
                        </div>

                        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
                            Haberler & Duyurular
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Altınyıldız İstanbul Spor Kulübü'nden en güncel haberler, duyurular ve etkinlikler
                        </p>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-8 bg-white dark:bg-slate-900 border-b">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category, index) => (
                            <button
                                key={index}
                                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${index === 0
                                        ? 'bg-altinyildiz-gold-500 text-white shadow-lg'
                                        : 'bg-muted text-muted-foreground hover:bg-altinyildiz-gold-100 hover:text-altinyildiz-gold-800 dark:hover:bg-altinyildiz-gold-900/20 dark:hover:text-altinyildiz-gold-300'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured News */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="flex items-center mb-4">
                                <Tag className="w-5 h-5 text-altinyildiz-gold-500 mr-2" />
                                <span className="text-sm font-medium text-altinyildiz-gold-600">Öne Çıkan Haber</span>
                            </div>

                            <h2 className="text-4xl font-bold text-foreground mb-6">
                                {news[0].title}
                            </h2>

                            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                                {news[0].excerpt}
                            </p>

                            <div className="flex items-center space-x-6 mb-6">
                                <div className="flex items-center space-x-2">
                                    <Calendar className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">{news[0].date}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Tag className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">{news[0].category}</span>
                                </div>
                            </div>

                            <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 hover:from-altinyildiz-gold-600 hover:to-altinyildiz-gold-700 text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                                Devamını Oku
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </button>
                        </div>

                        <div className="bg-gradient-to-br from-altinyildiz-gold-100 to-altinyildiz-purple-100 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-purple-900/20 rounded-2xl p-8 border shadow-lg">
                            <div className="w-full h-64 bg-gradient-to-br from-altinyildiz-gold-200 to-altinyildiz-purple-200 dark:from-altinyildiz-gold-800/30 dark:to-altinyildiz-purple-800/30 rounded-xl flex items-center justify-center">
                                <MapPin className="w-16 h-16 text-altinyildiz-gold-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* News Grid */}
            <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Tüm Haberler</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {news.slice(1).map((article, index) => (
                            <article
                                key={article.id}
                                className="group bg-white dark:bg-slate-800 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                            >
                                <div className="h-48 bg-gradient-to-br from-altinyildiz-gold-100 to-altinyildiz-purple-100 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-purple-900/20 flex items-center justify-center">
                                    <Newspaper className="w-12 h-12 text-altinyildiz-gold-500" />
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center space-x-4 mb-4">
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="w-4 h-4 text-muted-foreground" />
                                            <span className="text-sm text-muted-foreground">{article.date}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Tag className="w-4 h-4 text-muted-foreground" />
                                            <span className="text-sm text-muted-foreground">{article.category}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-altinyildiz-gold-600 transition-colors">
                                        {article.title}
                                    </h3>

                                    <p className="text-muted-foreground leading-relaxed mb-4">
                                        {article.excerpt}
                                    </p>

                                    <button className="inline-flex items-center text-altinyildiz-gold-600 hover:text-altinyildiz-gold-700 font-medium transition-colors">
                                        Devamını Oku
                                        <ArrowRight className="ml-1 h-4 w-4" />
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Yaklaşan Etkinlikler</h2>
                        <p className="text-muted-foreground">Takvimimizdeki önemli tarihler ve etkinlikler</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {events.map((event, index) => (
                            <div
                                key={index}
                                className="bg-gradient-to-br from-altinyildiz-gold-50 to-altinyildiz-purple-50 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-purple-900/20 p-6 rounded-2xl border shadow-lg"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 bg-gradient-to-br from-altinyildiz-gold-500 to-altinyildiz-purple-500 rounded-xl flex items-center justify-center">
                                            <Trophy className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-altinyildiz-gold-600">{event.type}</div>
                                            <div className="text-sm text-muted-foreground">{event.teams}</div>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold text-foreground mb-4">{event.title}</h3>

                                <div className="space-y-2">
                                    <div className="flex items-center space-x-3">
                                        <Calendar className="w-4 h-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">{event.date}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Clock className="w-4 h-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">{event.time}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="w-4 h-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">{event.location}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-16 bg-gradient-to-br from-altinyildiz-gold-50 via-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-gold-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-foreground mb-6">Haberlerden Haberdar Olun</h2>
                    <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                        En güncel haberler, duyurular ve etkinliklerden haberdar olmak için e-posta listemize katılın.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="E-posta adresiniz"
                            className="flex-1 px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-altinyildiz-gold-500 dark:bg-slate-700 dark:text-white"
                        />
                        <button className="px-6 py-3 bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 hover:from-altinyildiz-gold-600 hover:to-altinyildiz-gold-700 text-white rounded-lg font-medium transition-all duration-200 shadow-lg">
                            Abone Ol
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
