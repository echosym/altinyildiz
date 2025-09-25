import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import {
    Users,
    Trophy,
    Star,
    Target,
    Heart,
    Volleyball,
    Calendar,
    MapPin,
    Award,
    CheckCircle,
    ArrowRight
} from 'lucide-react'

export default function TakimlarPage() {
    const teams = [
        {
            name: "Mini Takımlar",
            age: "7–9 Yaş",
            icon: Heart,
            color: "from-altinyildiz-pink-500 to-altinyildiz-pink-600",
            description: "Sporun en eğlenceli, en keşif dolu yolculuğu… Çocuklarımız voleybolun temel hareketlerini öğrenirken oyunla sporu sevmeyi, paylaşmayı ve takım ruhunu keşfeder.",
            features: ["Temel voleybol hareketleri", "Oyunla öğrenme", "Takım ruhu gelişimi", "Sosyal beceriler"],
            schedule: "Cumartesi 10:00-12:30",
            coach: "Kerim Aydın"
        },
        {
            name: "Midi Takımlar",
            age: "10–12 Yaş",
            icon: Target,
            color: "from-altinyildiz-blue-500 to-altinyildiz-blue-600",
            description: "Teknik ve taktik bilgilerin temeli bu yaşta atılır. Çocuklarımız sahada daha fazla sorumluluk almayı öğrenir; özgüven, disiplin ve mücadele duygusu gelişir.",
            features: ["Teknik gelişim", "Taktik bilgiler", "Sorumluluk alma", "Özgüven gelişimi"],
            schedule: "Cumartesi 13:00-15:30",
            coach: "Selin Aykoç"
        },
        {
            name: "Küçük Takımlar",
            age: "13–14 Yaş",
            icon: Volleyball,
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600",
            description: "Artık sahada hedefler büyür. Sporcularımız Türkiye Voleybol Federasyonu liglerinde mücadele eder. Hem fiziksel gelişim hem de teknik seviye hızla yükselir.",
            features: ["TVF liglerinde mücadele", "Fiziksel gelişim", "Teknik seviye artışı", "Hedef belirleme"],
            schedule: "Pazar 10:00-12:30",
            coach: "Onur Yenihayat"
        },
        {
            name: "Yıldız Takımlar",
            age: "15–16 Yaş",
            icon: Star,
            color: "from-altinyildiz-gold-500 to-altinyildiz-gold-600",
            description: "Yoğun antrenman temposu ve resmi lig tecrübeleriyle sporcular profesyonel sporculuğa ilk adımlarını atar. Kararlılık, dayanıklılık ve taktiksel bilinç bu kategorinin temelini oluşturur.",
            features: ["Profesyonel sporculuğa geçiş", "Yoğun antrenman", "Taktiksel bilinç", "Kararlılık gelişimi"],
            schedule: "Pazar 13:00-15:30",
            coach: "Hasan Körfez"
        }
    ]

    const achievements = [
        {
            title: "TVF Ligleri",
            description: "Birçok yaş kategorisinde resmi liglerde mücadele",
            icon: Trophy,
            color: "from-altinyildiz-gold-500 to-altinyildiz-gold-600"
        },
        {
            title: "Milli Takım",
            description: "Sporcularımız milli takım seçmelerinde yer alma başarısı",
            icon: Star,
            color: "from-altinyildiz-purple-500 to-altinyildiz-purple-600"
        },
        {
            title: "Büyük Aile",
            description: "Bölgesinde en çok tercih edilen kulüplerden biri",
            icon: Users,
            color: "from-altinyildiz-pink-500 to-altinyildiz-pink-600"
        }
    ]

    const coaches = [
        {
            name: "Aysu Er",
            role: "Kulüp Başkanı & Baş Antrenör",
            specialization: "Altyapı Eğitimi",
            experience: "15 Yıl",
            description: "Voleybol altyapı eğitimi, takım yönetimi ve sporcu gelişimi konularında uzman."
        },
        {
            name: "Hasan Körfez",
            role: "Baş Antrenör",
            specialization: "Savunma & Libero",
            experience: "12 Yıl",
            description: "Eski Milli Takım Libero. Savunma, oyun okuma, libero eğitimi konularında uzman."
        },
        {
            name: "Onur Yenihayat",
            role: "A ve B Takımlar Sorumlusu",
            specialization: "Teknik Gelişim",
            experience: "8 Yıl",
            description: "Sporcuların teknik gelişimi ve performans artışı konularında uzman."
        },
        {
            name: "Selin Aykoç",
            role: "Yaş Grupları Takımlar Sorumlusu",
            specialization: "Genç Sporcu Gelişimi",
            experience: "6 Yıl",
            description: "Genç sporcuların hem teknik hem de kişisel gelişiminde uzman."
        },
        {
            name: "Kerim Aydın",
            role: "Mini Takımlar Sorumlusu",
            specialization: "Temel Eğitim",
            experience: "5 Yıl",
            description: "Küçük yaş gruplarında temel voleybol eğitimi konularında uzman."
        }
    ]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-altinyildiz-purple-50 via-altinyildiz-gold-50 to-altinyildiz-pink-50 dark:from-altinyildiz-purple-900/20 dark:via-altinyildiz-gold-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium bg-altinyildiz-purple-100 text-altinyildiz-purple-800 dark:bg-altinyildiz-purple-900/20 dark:text-altinyildiz-purple-300 mb-6">
                            <Users className="w-4 h-4 mr-2" />
                            TAKIMLAR
                        </div>

                        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
                            Takımlarımız
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Her yaştan sporcumuza, gelişimlerine uygun takımlarda yer alma fırsatı sunuyoruz.
                            Her kategori, sporcuların hem teknik hem de kişisel gelişimini adım adım destekleyecek şekilde planlanır.
                        </p>
                    </div>
                </div>
            </section>

            {/* Teams */}
            <section className="py-24 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                            Takım Kategorileri
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Yaş gruplarına göre özel olarak tasarlanmış takımlarımız
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {teams.map((team, index) => {
                            const Icon = team.icon
                            return (
                                <div
                                    key={index}
                                    className="group bg-white dark:bg-slate-800 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                                >
                                    {/* Header */}
                                    <div className={`bg-gradient-to-br ${team.color} p-8 text-white relative`}>
                                        <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full" />
                                        <div className="relative">
                                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                                                <Icon className="w-8 h-8 text-white" />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-2">{team.name}</h3>
                                            <p className="text-white/90 text-lg">{team.age}</p>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8">
                                        <p className="text-muted-foreground leading-relaxed mb-6">
                                            {team.description}
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                            <div className="flex items-center space-x-3">
                                                <Calendar className="w-5 h-5 text-altinyildiz-gold-500" />
                                                <div>
                                                    <div className="text-sm text-muted-foreground">Antrenman</div>
                                                    <div className="font-semibold text-foreground">{team.schedule}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Award className="w-5 h-5 text-altinyildiz-purple-500" />
                                                <div>
                                                    <div className="text-sm text-muted-foreground">Antrenör</div>
                                                    <div className="font-semibold text-foreground">{team.coach}</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <h4 className="font-semibold text-foreground">Özellikler:</h4>
                                            {team.features.map((feature, featureIndex) => (
                                                <div key={featureIndex} className="flex items-center space-x-3">
                                                    <CheckCircle className="w-4 h-4 text-altinyildiz-gold-500 flex-shrink-0" />
                                                    <span className="text-sm text-muted-foreground">{feature}</span>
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

            {/* Achievements */}
            <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                            Takım Başarıları
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Takımlarımızın elde ettiği başarılar ve katıldığı organizasyonlar
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {achievements.map((achievement, index) => {
                            const Icon = achievement.icon
                            return (
                                <div
                                    key={index}
                                    className="text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border shadow-lg"
                                >
                                    <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-4">{achievement.title}</h3>
                                    <p className="text-muted-foreground">{achievement.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Coaches */}
            <section className="py-24 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                            Antrenör Kadromuz
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Alanında uzman ve deneyimli antrenör kadromuz
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {coaches.map((coach, index) => (
                            <div
                                key={index}
                                className="bg-gradient-to-br from-altinyildiz-gold-50 to-altinyildiz-purple-50 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-purple-900/20 p-6 rounded-2xl border shadow-lg"
                            >
                                <div className="text-center mb-4">
                                    <div className="w-16 h-16 bg-gradient-to-br from-altinyildiz-gold-500 to-altinyildiz-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                        <Users className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-1">{coach.name}</h3>
                                    <p className="text-altinyildiz-gold-600 font-semibold">{coach.role}</p>
                                </div>

                                <div className="space-y-3">
                                    <div>
                                        <div className="text-sm text-muted-foreground">Uzmanlık Alanı</div>
                                        <div className="font-semibold text-foreground">{coach.specialization}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground">Deneyim</div>
                                        <div className="font-semibold text-foreground">{coach.experience}</div>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {coach.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-altinyildiz-gold-50 via-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-gold-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                        Takımımıza Katılın
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                        Çocuğunuzun yaşına uygun takımımıza katılması için hemen başvuru yapın.
                        Size en uygun takımı belirleyip bilgilendirme yapacağız.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 hover:from-altinyildiz-gold-600 hover:to-altinyildiz-gold-700 text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center">
                            Takım Başvurusu
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </button>
                        <button className="px-8 py-4 border-2 border-altinyildiz-purple-500 text-altinyildiz-purple-500 rounded-lg font-medium hover:bg-altinyildiz-purple-500 hover:text-white transition-all duration-200">
                            İletişime Geç
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
