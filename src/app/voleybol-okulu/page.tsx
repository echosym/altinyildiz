import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import {
    Volleyball,
    Calendar,
    Clock,
    Users,
    Award,
    MapPin,
    Heart,
    Target,
    Star,
    CheckCircle,
    ArrowRight,
    GraduationCap
} from 'lucide-react'

export default function VoleybolOkuluPage() {
    const ageGroups = [
        {
            name: "Mini Takımlar",
            age: "7–9 Yaş",
            icon: Heart,
            color: "from-altinyildiz-pink-500 to-altinyildiz-pink-600",
            description: "Sporun en eğlenceli, en keşif dolu yolculuğu… Çocuklarımız voleybolun temel hareketlerini öğrenirken oyunla sporu sevmeyi, paylaşmayı ve takım ruhunu keşfeder.",
            features: ["Temel voleybol hareketleri", "Oyunla öğrenme", "Takım ruhu gelişimi", "Sosyal beceriler"]
        },
        {
            name: "Midi Takımlar",
            age: "10–12 Yaş",
            icon: Target,
            color: "from-altinyildiz-blue-500 to-altinyildiz-blue-600",
            description: "Teknik ve taktik bilgilerin temeli bu yaşta atılır. Çocuklarımız sahada daha fazla sorumluluk almayı öğrenir; özgüven, disiplin ve mücadele duygusu gelişir.",
            features: ["Teknik gelişim", "Taktik bilgiler", "Sorumluluk alma", "Özgüven gelişimi"]
        },
        {
            name: "Küçük Takımlar",
            age: "13–14 Yaş",
            icon: Volleyball,
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600",
            description: "Artık sahada hedefler büyür. Sporcularımız Türkiye Voleybol Federasyonu liglerinde mücadele eder. Hem fiziksel gelişim hem de teknik seviye hızla yükselir.",
            features: ["TVF liglerinde mücadele", "Fiziksel gelişim", "Teknik seviye artışı", "Hedef belirleme"]
        },
        {
            name: "Yıldız Takımlar",
            age: "15–16 Yaş",
            icon: Star,
            color: "from-altinyildiz-gold-500 to-altinyildiz-gold-600",
            description: "Yoğun antrenman temposu ve resmi lig tecrübeleriyle sporcular profesyonel sporculuğa ilk adımlarını atar. Kararlılık, dayanıklılık ve taktiksel bilinç bu kategorinin temelini oluşturur.",
            features: ["Profesyonel sporculuğa geçiş", "Yoğun antrenman", "Taktiksel bilinç", "Kararlılık gelişimi"]
        }
    ]

    const programDetails = [
        {
            icon: Calendar,
            title: "Eğitim Süresi",
            value: "10 Ay",
            description: "Eylül - Haziran arası"
        },
        {
            icon: Clock,
            title: "Haftalık Program",
            value: "2.5 Saat",
            description: "Hafta sonu antrenmanları"
        },
        {
            icon: Users,
            title: "Toplam Eğitim",
            value: "120 Saat",
            description: "Sezon boyunca"
        },
        {
            icon: Award,
            title: "Sertifika",
            value: "Katılım Belgesi",
            description: "Devamlılık gösteren öğrencilere"
        }
    ]

    const facilityFeatures = [
        "Uluslararası standartlarda voleybol sahası",
        "9 m tavan yüksekliği ve profesyonel zemin",
        "Modern aydınlatma, ısıtma ve havalandırma sistemleri",
        "Sporcu konforu için geniş soyunma odası",
        "25 kişilik veli izleme alanı",
        "Otopark ve sosyal alan imkânları"
    ]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-altinyildiz-blue-50 via-altinyildiz-purple-50 to-altinyildiz-gold-50 dark:from-altinyildiz-blue-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-gold-900/20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium bg-altinyildiz-blue-100 text-altinyildiz-blue-800 dark:bg-altinyildiz-blue-900/20 dark:text-altinyildiz-blue-300 mb-6">
                            <Volleyball className="w-4 h-4 mr-2" />
                            VOLEYBOL OKULU
                        </div>

                        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
                            Voleybol Okulumuz
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                            Topluma faydalı birey, Türk voleyboluna yetenekli sporcu yetiştirme amacıyla çalışmalarımıza devam ediyoruz.
                            Her sezon Eylül ayının ilk hafta sonu faaliyete başlayıp Haziran ayına kadar devam etmektedir.
                        </p>

                        <Button size="lg" className="bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 hover:from-altinyildiz-gold-600 hover:to-altinyildiz-gold-700 text-white shadow-lg">
                            Ön Başvuru Formu
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Program Details */}
            <section className="py-24 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                            Program Detayları
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Sporcularımızın gelişimi için özel olarak tasarlanmış eğitim programı
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {programDetails.map((detail, index) => {
                            const Icon = detail.icon
                            return (
                                <div
                                    key={index}
                                    className="text-center p-8 bg-gradient-to-br from-altinyildiz-gold-50 to-altinyildiz-gold-100 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-gold-800/20 rounded-2xl border shadow-lg"
                                >
                                    <div className="w-16 h-16 bg-gradient-to-br from-altinyildiz-gold-500 to-altinyildiz-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-foreground mb-2">{detail.value}</h3>
                                    <h4 className="text-lg font-semibold text-foreground mb-2">{detail.title}</h4>
                                    <p className="text-muted-foreground">{detail.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Age Groups */}
            <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                            Yaş Grupları
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Her yaştan sporcumuza, gelişimlerine uygun takımlarda yer alma fırsatı sunuyoruz
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {ageGroups.map((group, index) => {
                            const Icon = group.icon
                            return (
                                <div
                                    key={index}
                                    className="group bg-white dark:bg-slate-800 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                                >
                                    {/* Header */}
                                    <div className={`bg-gradient-to-br ${group.color} p-8 text-white relative`}>
                                        <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full" />
                                        <div className="relative">
                                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                                                <Icon className="w-8 h-8 text-white" />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-2">{group.name}</h3>
                                            <p className="text-white/90 text-lg">{group.age}</p>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8">
                                        <p className="text-muted-foreground leading-relaxed mb-6">
                                            {group.description}
                                        </p>

                                        <div className="space-y-3">
                                            <h4 className="font-semibold text-foreground">Özellikler:</h4>
                                            {group.features.map((feature, featureIndex) => (
                                                <div key={featureIndex} className="flex items-center space-x-3">
                                                    <CheckCircle className="w-5 h-5 text-altinyildiz-gold-500 flex-shrink-0" />
                                                    <span className="text-muted-foreground">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Facility */}
            <section className="py-24 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="flex items-center mb-6">
                                <MapPin className="w-8 h-8 text-altinyildiz-gold-500 mr-3" />
                                <h2 className="text-4xl font-bold text-foreground">Tesis Bilgilerimiz</h2>
                            </div>

                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                Altınyıldız İstanbul Spor Kulübü antrenmanlarını Soul Entertainment Spor Kompleksi
                                sahasında gerçekleştirmektedir. Modern altyapısı ve geniş imkânlarıyla sporcularımızın
                                gelişimine katkı sağlayacak bu tesiste, hedefimiz daha yüksek başarılar elde etmek.
                            </p>

                            <div className="bg-gradient-to-br from-altinyildiz-gold-50 to-altinyildiz-gold-100 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-gold-800/20 p-6 rounded-xl border mb-8">
                                <h3 className="font-bold text-foreground mb-4">Adres</h3>
                                <p className="text-muted-foreground">
                                    Soul Entertainment Spor Kompleksi<br />
                                    Koza Mahallesi 1638 sokak I blok No:21/2 İstanbul, TÜRKİYE
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h3 className="font-semibold text-foreground mb-4">Tesis Özellikleri:</h3>
                                {facilityFeatures.map((feature, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <CheckCircle className="w-5 h-5 text-altinyildiz-gold-500 flex-shrink-0" />
                                        <span className="text-muted-foreground">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20 p-8 rounded-2xl border shadow-lg">
                            <div className="text-center">
                                <GraduationCap className="w-16 h-16 text-altinyildiz-purple-500 mx-auto mb-6" />
                                <h3 className="text-2xl font-bold text-foreground mb-4">Eğitim Süreci</h3>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    Sporcu adayları, alanında uzman ve tecrübeli antrenörlerden eğitim alma imkanına sahip olmaktadır.
                                    Yeterli devamlılık ve disiplini gösteren öğrencilerimize katılım sertifikası verilmektedir.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    Temel voleybol eğitimi alan sporcu adayları arasından yeterli görülenler ise Altınyıldız altyapı
                                    takımlarına dahil edilmekte ve yarışmacı takımların bir parçası olabilmektedir.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-altinyildiz-gold-50 via-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-gold-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                        Hemen Başlayın
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                        Çocuğunuzun voleybol yolculuğuna başlaması için ön başvuru formunu doldurun.
                        Size en kısa sürede dönüş yapacağız.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 hover:from-altinyildiz-gold-600 hover:to-altinyildiz-gold-700 text-white shadow-lg">
                            Ön Başvuru Formu
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="lg" className="border-2">
                            İletişime Geç
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
