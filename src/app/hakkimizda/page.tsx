import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Star, Target, Users, Trophy, Heart, Award, Shield, BookOpen } from 'lucide-react'

export default function HakkimizdaPage() {
    const values = [
        {
            icon: Heart,
            title: 'Sevgi',
            description: 'Sporcularımıza ve ailelerine karşı sevgi dolu yaklaşımımız',
            color: 'from-altinyildiz-pink-500 to-altinyildiz-pink-600'
        },
        {
            icon: Shield,
            title: 'Güven',
            description: 'Güvenli ve destekleyici bir ortamda spor yapma imkanı',
            color: 'from-altinyildiz-purple-500 to-altinyildiz-purple-600'
        },
        {
            icon: Trophy,
            title: 'Başarı',
            description: 'Sürekli gelişim ve mükemmellik arayışı',
            color: 'from-altinyildiz-gold-500 to-altinyildiz-gold-600'
        },
        {
            icon: Users,
            title: 'Takım Ruhu',
            description: 'Birlikte büyüme ve güçlenme değeri',
            color: 'from-altinyildiz-gray-500 to-altinyildiz-gray-600'
        }
    ]

    const achievements = [
        {
            number: '21',
            title: 'Yıl Deneyim',
            description: 'Voleybol altyapısında uzun yılların deneyimi'
        },
        {
            number: '500+',
            title: 'Sporcu',
            description: 'Çatımız altında yetişen sporcu sayısı'
        },
        {
            number: '4',
            title: 'Yaş Grubu',
            description: '7-16 yaş arası geniş yaş kategorisi'
        },
        {
            number: '100%',
            title: 'Memnuniyet',
            description: 'Ailelerimizin güveni ve memnuniyeti'
        }
    ]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-altinyildiz-gold-50 via-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-gold-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium bg-altinyildiz-gold-100 text-altinyildiz-gold-800 dark:bg-altinyildiz-gold-900/20 dark:text-altinyildiz-gold-300 mb-6">
                            <Star className="w-4 h-4 mr-2" />
                            HAKKIMIZDA
                        </div>

                        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
                            Yıldızların Işığını
                            <span className="block bg-gradient-to-r from-altinyildiz-gold-500 via-altinyildiz-purple-500 to-altinyildiz-pink-500 bg-clip-text text-transparent">
                                Sahaya Taşıyoruz
                            </span>
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Altınyıldız İstanbul Spor Kulübü olarak biz; yıldızların ışığını sahaya taşıyan,
                            gençlerin hayallerini umutla büyüten bir aileyiz.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Mission */}
                        <div className="bg-gradient-to-br from-altinyildiz-gold-50 to-altinyildiz-gold-100 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-gold-800/20 p-8 rounded-2xl border shadow-lg">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-altinyildiz-gold-500 to-altinyildiz-gold-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                                    <Target className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-foreground">Misyonumuz</h2>
                            </div>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                Altınyıldız İstanbul Spor Kulübü olarak biz; yıldızların ışığını sahaya taşıyan,
                                gençlerin hayallerini umutla büyüten bir aileyiz. Amacımız; sadece voleybol öğreten
                                bir kulüp olmak değil, her sporcumuza yaşam boyu yol gösterecek değerler kazandırmaktır.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                Disiplinle özgüveni, mücadeleyle sevgiyi, sporla hayata tutunmayı öğretiriz.
                                Çünkü inanıyoruz: Bir çocuğun kalbine spor sevgisini koymak, geleceğe ışık yakmaktır.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="bg-gradient-to-br from-altinyildiz-purple-50 to-altinyildiz-purple-100 dark:from-altinyildiz-purple-900/20 dark:to-altinyildiz-purple-800/20 p-8 rounded-2xl border shadow-lg">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-altinyildiz-purple-500 to-altinyildiz-purple-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                                    <Star className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-foreground">Vizyonumuz</h2>
                            </div>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                Altınyıldız İstanbul Spor Kulübü, yarının yıldızlarını bugünden yetiştirir.
                                Hayalimiz; Türkiye'de ve dünyada genç sporculara ilham veren, sahadaki başarılarıyla
                                olduğu kadar saha dışı duruşuyla da örnek gösterilen bir kulüp olmaktır.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                Bizim vizyonumuz, sadece kupa kazanmak değil; çocukların gözlerindeki ışığı,
                                ailelerin kalbindeki güveni, toplumun yarınlara dair umudunu büyütmektir.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                            Değerlerimiz
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Kulübümüzün temelini oluşturan değerler ve ilkeler
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => {
                            const Icon = value.icon
                            return (
                                <div
                                    key={index}
                                    className="group bg-white dark:bg-slate-800 p-8 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="py-24 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                            Başarılarımız
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Yılların deneyimi ve elde ettiğimiz başarılar
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {achievements.map((achievement, index) => (
                            <div
                                key={index}
                                className="text-center p-8 bg-gradient-to-br from-altinyildiz-gold-50 to-altinyildiz-gold-100 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-gold-800/20 rounded-2xl border shadow-lg"
                            >
                                <div className="text-5xl font-bold text-altinyildiz-gold-600 mb-2">
                                    {achievement.number}
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-2">{achievement.title}</h3>
                                <p className="text-muted-foreground">{achievement.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 bg-gradient-to-br from-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20 p-8 rounded-2xl border">
                        <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Öne Çıkan Başarılar</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <Award className="w-12 h-12 text-altinyildiz-gold-500 mx-auto mb-4" />
                                <h4 className="font-bold text-foreground mb-2">TVF Ligleri</h4>
                                <p className="text-muted-foreground text-sm">Birçok yaş kategorisinde resmi liglerde yer aldık</p>
                            </div>
                            <div className="text-center">
                                <Trophy className="w-12 h-12 text-altinyildiz-purple-500 mx-auto mb-4" />
                                <h4 className="font-bold text-foreground mb-2">Milli Takım</h4>
                                <p className="text-muted-foreground text-sm">Sporcularımız milli takım seçmelerinde yer alma başarısı gösterdi</p>
                            </div>
                            <div className="text-center">
                                <Users className="w-12 h-12 text-altinyildiz-pink-500 mx-auto mb-4" />
                                <h4 className="font-bold text-foreground mb-2">Büyük Aile</h4>
                                <p className="text-muted-foreground text-sm">Bölgesinde en çok tercih edilen kulüplerden biri olduk</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Story */}
            <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="flex items-center justify-center mb-6">
                            <BookOpen className="w-12 h-12 text-altinyildiz-gold-500 mr-4" />
                            <h2 className="text-4xl font-bold tracking-tight text-foreground">
                                Hikayemiz
                            </h2>
                        </div>

                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border shadow-lg">
                            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                                Altınyıldız İstanbul Spor Kulübü, 21. yılında yüzlerce sporcuyu çatısı altında
                                buluşturmaya devam ediyor. Kurulduğumuz günden bu yana binlerce çocuğa spor sevgisi
                                aşılayan kulübümüz, disiplin, takım ruhu ve başarı değerlerini nesilden nesile aktarıyor.
                            </p>

                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Bugün geldiğimiz noktada; yalnızca sahada değil, ailelerin güveninde ve sporcularımızın
                                karakterinde de iz bırakan bir kulüp olmanın gururunu yaşıyoruz. Altınyıldız İstanbul
                                Spor Kulübü olarak önümüzdeki yıllarda da daha büyük hedeflere koşmaya devam edeceğiz.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
