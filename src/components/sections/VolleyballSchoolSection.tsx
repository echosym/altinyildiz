import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MapPin, Calendar, Clock, Users, Award, ArrowRight, Volleyball, Target, Heart } from 'lucide-react'

export function VolleyballSchoolSection() {
    const ageGroups = [
        {
            name: "Mini Takımlar",
            age: "7–9 Yaş",
            icon: Heart,
            color: "from-pink-500 to-rose-500",
            description: "Sporun en eğlenceli, en keşif dolu yolculuğu"
        },
        {
            name: "Midi Takımlar",
            age: "10–12 Yaş",
            icon: Target,
            color: "from-blue-500 to-cyan-500",
            description: "Teknik ve taktik bilgilerin temeli bu yaşta atılır"
        },
        {
            name: "Küçük Takımlar",
            age: "13–14 Yaş",
            icon: Volleyball,
            color: "from-green-500 to-emerald-500",
            description: "Artık sahada hedefler büyür"
        },
        {
            name: "Yıldız Takımlar",
            age: "15–16 Yaş",
            icon: Award,
            color: "from-yellow-500 to-orange-500",
            description: "Profesyonel sporculuğa ilk adımlar"
        }
    ]

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium bg-muted text-muted-foreground mb-6">
                        <Volleyball className="w-4 h-4 mr-2" />
                        VOLEYBOL OKULU
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                        Voleybol Okulumuz
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Topluma faydalı birey, Türk voleyboluna yetenekli sporcu yetiştirme amacıyla çalışmalarımıza devam ediyoruz.
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="space-y-6">
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Altınyıldız İstanbul Spor Kulübü Voleybol Okulları, her sezon Eylül ayının ilk hafta sonu faaliyete başlayıp Haziran ayına kadar devam etmektedir.
                                Okullarımızın öncelikli amacı, çocuklarımızın fiziksel ve sosyal gelişiminin sağlanmasının yanı sıra altyapımıza sporcu yetiştirmektir.
                            </p>

                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Sporcu adayları, alanında uzman ve tecrübeli antrenörlerden eğitim alma imkanına sahip olmaktadır.
                                Yeterli devamlılık ve disiplini gösteren öğrencilerimize katılım sertifikası verilmektedir.
                            </p>
                        </div>

                        {/* Program Details */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                                <Calendar className="w-6 h-6 text-primary" />
                                <div>
                                    <div className="font-semibold text-foreground">10 Ay</div>
                                    <div className="text-sm text-muted-foreground">Eğitim Süresi</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                                <Clock className="w-6 h-6 text-primary" />
                                <div>
                                    <div className="font-semibold text-foreground">2.5 Saat</div>
                                    <div className="text-sm text-muted-foreground">Hafta Sonu</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                                <Users className="w-6 h-6 text-primary" />
                                <div>
                                    <div className="font-semibold text-foreground">120 Saat</div>
                                    <div className="text-sm text-muted-foreground">Toplam Eğitim</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                                <Award className="w-6 h-6 text-primary" />
                                <div>
                                    <div className="font-semibold text-foreground">Sertifika</div>
                                    <div className="text-sm text-muted-foreground">Katılım Belgesi</div>
                                </div>
                            </div>
                        </div>

                        <Link href="/voleybol-okulu">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                Ön Başvuru Formu
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </div>

                    {/* Right Content - Tesis */}
                    <div className="bg-card p-8 rounded-2xl border border-border shadow-lg">
                        <h3 className="text-2xl font-bold text-card-foreground mb-6 flex items-center">
                            <MapPin className="w-6 h-6 mr-3 text-primary" />
                            Tesis Bilgilerimiz
                        </h3>

                        <div className="space-y-4 mb-6">
                            <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                <div>
                                    <div className="font-semibold text-card-foreground">Soul Entertainment Spor Kompleksi</div>
                                    <div className="text-sm text-muted-foreground">Koza Mahallesi 1638 sokak I blok No:21/2 İstanbul</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span>Uluslararası standartlarda voleybol sahası</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span>9 m tavan yüksekliği ve profesyonel zemin</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span>Modern aydınlatma, ısıtma ve havalandırma</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span>25 kişilik veli izleme alanı</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span>Otopark ve sosyal alan imkânları</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Age Groups */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ageGroups.map((group, index) => {
                        const Icon = group.icon
                        return (
                            <div
                                key={index}
                                className="group relative bg-white dark:bg-slate-800 p-6 rounded-xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className={`w-12 h-12 bg-gradient-to-br ${group.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>

                                <h3 className="text-lg font-bold text-foreground mb-1">
                                    {group.name}
                                </h3>

                                <div className="text-sm font-semibold text-muted-foreground mb-3">
                                    {group.age}
                                </div>

                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {group.description}
                                </p>

                                <div className={`absolute top-4 right-4 w-16 h-16 bg-gradient-to-br ${group.color} rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
