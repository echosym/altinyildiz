'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import {
    HelpCircle,
    ChevronDown,
    ChevronUp,
    Users,
    Calendar,
    MapPin,
    Award,
    Phone,
    Mail,
    MessageCircle
} from 'lucide-react'
import { useState } from 'react'

export default function SSSPage() {
    const [openItems, setOpenItems] = useState<number[]>([])

    const toggleItem = (index: number) => {
        setOpenItems(prev =>
            prev.includes(index)
                ? prev.filter(item => item !== index)
                : [...prev, index]
        )
    }

    const faqs = [
        {
            question: "Çocuğum kulübe nasıl kayıt yaptırabilir?",
            answer: "Kulüp ofisimizden veya web sitemiz üzerinden başvuru formunu doldurarak kayıt yaptırabilirsiniz. İlk kayıt sırasında kimlik bilgileri, sağlık beyan taahütname ve veli izin belgesi gereklidir."
        },
        {
            question: "Antrenmanlarımız nerede yapılıyor?",
            answer: "Tüm antrenmanlarımız modern altyapıya sahip Soul Entertainment Spor Kompleksi sahasında gerçekleştirilmektedir. Adres: Koza Mahallesi 1638 sokak I blok No:21/2 İstanbul"
        },
        {
            question: "Antrenman gün ve saatleri nasıl belirleniyor?",
            answer: "Takım kategorilerine göre haftalık program yapılmaktadır. Hazırlık Grupları, Mini, Midi, Küçük ve Yıldız takımlar için farklı gün ve saatlerde antrenmanlar düzenlenir."
        },
        {
            question: "Sporcularımız Türkiye Voleybol Federasyonu (TVF) liglerine katılıyor mu?",
            answer: "Evet. Altınyıldız İstanbul Spor Kulübü, TVF resmi liglerinde mücadele eden lisanslı sporcular yetiştirmektedir."
        },
        {
            question: "Çocuğum hem derslerini hem voleybolu yürütebilir mi?",
            answer: "Evet. Akademik başarı bizim için önceliklidir. Sporcularımızın ders ve sınav dönemlerine uygun şekilde antrenman programları düzenlenir."
        },
        {
            question: "Kulübümüzde hangi yaş grupları yer alıyor?",
            answer: "2018 doğumlu miniklerden 2010 doğumlu gençlere kadar geniş bir yaş aralığında takımlarımız bulunmaktadır. Mini (7-9), Midi (10-12), Küçük (13-14) ve Yıldız (15-16) yaş grupları mevcuttur."
        },
        {
            question: "Veli olarak antrenmanları izleyebilir miyim?",
            answer: "Evet. Tesisimizde veliler için özel izleme alanı bulunmaktadır. 25 kişilik veli izleme alanımızda antrenmanları rahatlıkla takip edebilirsiniz."
        },
        {
            question: "Ücretlendirme nasıl yapılmaktadır?",
            answer: "Aylık ödeme seçeneği vardır. Detaylı bilgi için kulüp ofisimizle iletişime geçebilirsiniz. Ücretler yaş grubuna ve program yoğunluğuna göre değişiklik göstermektedir."
        },
        {
            question: "Sporcular için ek imkanlar sunuyor musunuz?",
            answer: "Evet. Fitness, kondisyon çalışmaları, kamp programları, sosyal etkinlikler ve motivasyon buluşmaları düzenlenmektedir. Sporcularımızın hem fiziksel hem de mental gelişimini destekliyoruz."
        },
        {
            question: "Kulübümüzün vizyonu nedir?",
            answer: "Altınyıldız İstanbul Spor Kulübü'nün vizyonu; sporcularını sadece sahada değil, hayatta da başarılı bireyler olarak yetiştirmek ve Türk voleyboluna yeni yıldızlar kazandırmaktır."
        }
    ]

    const quickInfo = [
        {
            icon: Users,
            title: "Yaş Grupları",
            description: "7-16 yaş arası",
            color: "from-altinyildiz-pink-500 to-altinyildiz-pink-600"
        },
        {
            icon: Calendar,
            title: "Eğitim Süresi",
            description: "10 ay (Eylül-Haziran)",
            color: "from-altinyildiz-blue-500 to-altinyildiz-blue-600"
        },
        {
            icon: MapPin,
            title: "Tesis",
            description: "Soul Entertainment Spor Kompleksi",
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600"
        },
        {
            icon: Award,
            title: "TVF Ligleri",
            description: "Resmi liglerde mücadele",
            color: "from-altinyildiz-gold-500 to-altinyildiz-gold-600"
        }
    ]

    const contactMethods = [
        {
            icon: Phone,
            title: "Telefon",
            content: "0 505 566 05 05",
            description: "Pazartesi - Cuma: 09:00 - 18:00",
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600"
        },
        {
            icon: Mail,
            title: "E-posta",
            content: "info@altinyildizsk.com",
            description: "24 saat içinde yanıt",
            color: "from-altinyildiz-blue-500 to-altinyildiz-blue-600"
        },
        {
            icon: MessageCircle,
            title: "WhatsApp",
            content: "0 505 566 05 05",
            description: "Hızlı mesajlaşma",
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600"
        }
    ]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-altinyildiz-blue-50 via-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-blue-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium bg-altinyildiz-blue-100 text-altinyildiz-blue-800 dark:bg-altinyildiz-blue-900/20 dark:text-altinyildiz-blue-300 mb-6">
                            <HelpCircle className="w-4 h-4 mr-2" />
                            SIK SORULAN SORULAR
                        </div>

                        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
                            Sık Sorulan Sorular
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Altınyıldız İstanbul Spor Kulübü hakkında merak ettiğiniz her şey.
                            Sorularınızın cevaplarını burada bulabilirsiniz.
                        </p>
                    </div>
                </div>
            </section>

            {/* Quick Info */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Hızlı Bilgiler</h2>
                        <p className="text-muted-foreground">Kulübümüz hakkında temel bilgiler</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {quickInfo.map((info, index) => {
                            const Icon = info.icon
                            return (
                                <div
                                    key={index}
                                    className="text-center p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl border shadow-lg"
                                >
                                    <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">{info.title}</h3>
                                    <p className="text-muted-foreground">{info.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Sık Sorulan Sorular</h2>
                        <p className="text-muted-foreground">En çok merak edilen konular ve cevapları</p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className="bg-white dark:bg-slate-800 rounded-2xl border shadow-lg overflow-hidden"
                                >
                                    <button
                                        onClick={() => toggleItem(index)}
                                        className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        <h3 className="text-lg font-semibold text-foreground pr-4">
                                            {faq.question}
                                        </h3>
                                        {openItems.includes(index) ? (
                                            <ChevronUp className="w-5 h-5 text-altinyildiz-gold-500 flex-shrink-0" />
                                        ) : (
                                            <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                                        )}
                                    </button>

                                    {openItems.includes(index) && (
                                        <div className="px-6 pb-6">
                                            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                                                <p className="text-muted-foreground leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Hala Sorunuz mu Var?</h2>
                        <p className="text-muted-foreground">Size en uygun iletişim yöntemini seçin</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {contactMethods.map((method, index) => {
                            const Icon = method.icon
                            return (
                                <div
                                    key={index}
                                    className="text-center p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">{method.title}</h3>
                                    <p className="text-foreground font-medium mb-2">{method.content}</p>
                                    <p className="text-sm text-muted-foreground mb-4">{method.description}</p>
                                    <button className={`px-6 py-3 bg-gradient-to-r ${method.color} text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200`}>
                                        İletişime Geç
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Additional Info */}
            <section className="py-16 bg-gradient-to-br from-altinyildiz-gold-50 via-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-gold-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Daha Fazla Bilgi</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                            Sorularınızın cevaplarını bulamadıysanız, bizimle iletişime geçmekten çekinmeyin.
                            Size en kısa sürede detaylı bilgi vereceğiz ve çocuğunuzun voleybol yolculuğuna
                            başlaması için gerekli tüm desteği sağlayacağız.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border shadow-lg">
                                <h3 className="text-xl font-bold text-foreground mb-4">Kayıt İşlemleri</h3>
                                <p className="text-muted-foreground mb-4">
                                    Kayıt işlemleri için gerekli belgeler ve süreç hakkında detaylı bilgi almak için bizimle iletişime geçin.
                                </p>
                                <button className="px-6 py-3 bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                                    Kayıt Bilgisi Al
                                </button>
                            </div>

                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border shadow-lg">
                                <h3 className="text-xl font-bold text-foreground mb-4">Tesis Ziyareti</h3>
                                <p className="text-muted-foreground mb-4">
                                    Tesisimizi görmek ve antrenmanları izlemek için randevu alabilirsiniz.
                                </p>
                                <button className="px-6 py-3 bg-gradient-to-r from-altinyildiz-purple-500 to-altinyildiz-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                                    Randevu Al
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
