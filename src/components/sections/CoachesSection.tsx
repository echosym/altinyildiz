import { Users, Award, Star, GraduationCap, Target, Heart, Trophy, Shield } from 'lucide-react'

export function CoachesSection() {
    const coaches = [
        {
            name: "Aysu Er",
            role: "Kulüp Başkanı & Baş Antrenör",
            experience: "15 Yıl",
            specialization: "Altyapı Eğitimi",
            icon: Trophy,
            color: "from-yellow-500 to-orange-500",
            achievements: ["TVF A Lisansı", "Takım Yönetimi Uzmanı", "Sporcu Gelişimi"],
            description: "Voleybol altyapı eğitimi, takım yönetimi ve sporcu gelişimi konularında uzman. Sporcularına yalnızca voleybolu değil; disiplin, özgüven, sorumluluk ve takım ruhunu da öğretir."
        },
        {
            name: "Hasan Körfez",
            role: "Baş Antrenör",
            experience: "12 Yıl",
            specialization: "Savunma & Libero",
            icon: Star,
            color: "from-purple-500 to-pink-500",
            achievements: ["Eski Milli Takım Libero", "Savunma Uzmanı", "Oyun Okuma"],
            description: "Eski Milli Takım Libero. Savunma, oyun okuma, libero eğitimi ve takım koordinasyonu konularında uzman. Sahada kazandığı tecrübeyi antrenörlükte gençlere aktarmaktadır."
        },
        {
            name: "Mehmet Yılmaz",
            role: "Teknik Antrenör",
            experience: "8 Yıl",
            specialization: "Teknik Gelişim",
            icon: Target,
            color: "from-blue-500 to-cyan-500",
            achievements: ["TVF B Lisansı", "Teknik Analiz", "Performans Gelişimi"],
            description: "Sporcuların teknik gelişimi ve performans artışı konularında uzman. Modern antrenman metodları ile sporcuları en üst seviyeye taşıyor."
        },
        {
            name: "Zeynep Kaya",
            role: "Mental Koç",
            experience: "10 Yıl",
            specialization: "Psikolojik Destek",
            icon: Heart,
            color: "from-green-500 to-emerald-500",
            achievements: ["Spor Psikolojisi Uzmanı", "Motivasyon Koçu", "Performans Analisti"],
            description: "Sporcuların mental güçlenmesi ve performans artışında uzman. Genç sporcuların özgüven gelişiminde önemli rol oynuyor."
        }
    ]

    const features = [
        {
            icon: GraduationCap,
            title: "Uzman Antrenörler",
            description: "TVF lisanslı, deneyimli antrenör kadromuz",
            color: "from-blue-500 to-blue-600"
        },
        {
            icon: Award,
            title: "Sürekli Eğitim",
            description: "Antrenörlerimiz sürekli kendilerini geliştirir",
            color: "from-green-500 to-green-600"
        },
        {
            icon: Shield,
            title: "Güvenli Ortam",
            description: "Sporcularımız güvenli ve destekleyici bir ortamda",
            color: "from-purple-500 to-purple-600"
        }
    ]

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium bg-muted text-muted-foreground mb-6">
                        <Users className="w-4 h-4 mr-2" />
                        TEKNİK KADRO
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                        Antrenörlerimiz
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Alanında uzman ve deneyimli antrenör kadromuz ile sporcularımızı en üst seviyeye taşıyoruz.
                    </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <div
                                key={index}
                                className="text-center p-6 bg-card rounded-xl border border-border shadow-lg"
                            >
                                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                                    <Icon className="w-8 h-8 text-primary-foreground" />
                                </div>
                                <h3 className="text-xl font-bold text-card-foreground mb-2">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </div>
                        )
                    })}
                </div>

                {/* Coaches Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {coaches.map((coach, index) => {
                        const Icon = coach.icon
                        return (
                            <div
                                key={index}
                                className="group relative bg-card rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                            >
                                {/* Header */}
                                <div className="bg-primary p-6 text-primary-foreground relative">
                                    <div className="absolute top-4 right-4 w-16 h-16 bg-primary-foreground/20 rounded-full" />
                                    <div className="relative">
                                        <div className="w-16 h-16 bg-primary-foreground/20 rounded-2xl flex items-center justify-center mb-4">
                                            <Icon className="w-8 h-8 text-primary-foreground" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-1">{coach.name}</h3>
                                        <p className="text-primary-foreground/90 font-medium text-sm">{coach.role}</p>
                                        <p className="text-primary-foreground/80 text-xs">{coach.experience} Deneyim</p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="mb-4">
                                        <h4 className="font-semibold text-card-foreground mb-2">{coach.specialization}</h4>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {coach.description}
                                        </p>
                                    </div>

                                    {/* Achievements */}
                                    <div className="space-y-2">
                                        <h5 className="text-sm font-semibold text-card-foreground">Uzmanlık Alanları:</h5>
                                        {coach.achievements.map((achievement, idx) => (
                                            <div key={idx} className="flex items-center space-x-2">
                                                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                                <span className="text-xs text-muted-foreground">{achievement}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Hover Effect */}
                                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                            </div>
                        )
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <div className="bg-card rounded-2xl p-8 border border-border shadow-lg max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-card-foreground mb-4">
                            Antrenörlerimizle Tanışın
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            Deneyimli antrenör kadromuz ile sporcularınızın potansiyelini keşfedin ve geliştirin.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                                Antrenörlerle İletişim
                            </button>
                            <button className="px-6 py-3 border-2 border-border text-foreground rounded-lg font-medium hover:bg-muted transition-all duration-200">
                                Eğitim Programları
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
