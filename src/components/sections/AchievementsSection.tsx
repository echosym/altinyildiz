import { Trophy, Star, Users, Award, Target, Heart } from 'lucide-react'

export function AchievementsSection() {
    const achievements = [
        {
            icon: Trophy,
            number: "4",
            title: "TVF Ligleri",
            subtitle: "ŞAMPİYONLUĞU",
            description: "Birçok yaş kategorisinde resmi liglerde mücadele",
            years: "2020, 2021, 2022, 2023",
            color: "from-yellow-500 to-orange-500",
            bgColor: "from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20"
        },
        {
            icon: Star,
            number: "6",
            title: "Milli Takım",
            subtitle: "SPORCU",
            description: "Sporcularımız milli takım seçmelerinde yer alma başarısı",
            years: "2019, 2020, 2021, 2022, 2023, 2024",
            color: "from-purple-500 to-pink-500",
            bgColor: "from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20"
        },
        {
            icon: Users,
            number: "500+",
            title: "Sporcu",
            subtitle: "AİLE",
            description: "Bölgesinde en çok tercih edilen kulüplerden biri",
            years: "21 yıldır büyüyen aile",
            color: "from-blue-500 to-cyan-500",
            bgColor: "from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20"
        }
    ]

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium bg-muted text-muted-foreground mb-6">
                        <Award className="w-4 h-4 mr-2" />
                        KUPALAR ve BAŞARILAR
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                        Başarılarımız
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Türk voleyboluna katkılarımız ve elde ettiğimiz başarılar
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {achievements.map((achievement, index) => {
                        const Icon = achievement.icon
                        return (
                            <div
                                key={index}
                                className="relative group bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                            >
                                {/* Icon */}
                                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                                    <Icon className="w-8 h-8 text-primary-foreground" />
                                </div>

                                {/* Number */}
                                <div className="text-5xl font-bold text-foreground mb-2">
                                    {achievement.number}
                                </div>

                                {/* Title */}
                                <div className="text-2xl font-bold text-foreground mb-1">
                                    {achievement.title}
                                </div>

                                {/* Subtitle */}
                                <div className="text-lg font-semibold text-muted-foreground mb-4">
                                    {achievement.subtitle}
                                </div>

                                {/* Years */}
                                <div className="text-sm text-muted-foreground mb-4 font-medium">
                                    {achievement.years}
                                </div>

                                {/* Description */}
                                <p className="text-muted-foreground leading-relaxed">
                                    {achievement.description}
                                </p>

                                {/* Decorative Element */}
                                <div className="absolute top-4 right-4 w-20 h-20 bg-primary rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300" />
                            </div>
                        )
                    })}
                </div>

                {/* Additional Stats */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-foreground mb-2">21</div>
                        <div className="text-sm text-muted-foreground font-medium">Yıl Deneyim</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-foreground mb-2">4</div>
                        <div className="text-sm text-muted-foreground font-medium">Yaş Grubu</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-foreground mb-2">100%</div>
                        <div className="text-sm text-muted-foreground font-medium">Memnuniyet</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-foreground mb-2">24/7</div>
                        <div className="text-sm text-muted-foreground font-medium">Destek</div>
                    </div>
                </div>
            </div>
        </section>
    )
}
