import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Send,
    MessageCircle,
    Users,
    Calendar,
    Instagram,
    Facebook,
    ArrowRight,
    CheckCircle
} from 'lucide-react'

export default function IletisimPage() {
    const contactInfo = [
        {
            icon: Phone,
            title: "Telefon",
            content: "0 505 566 05 05",
            subtitle: "Pazartesi - Cuma: 09:00 - 18:00",
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600",
            action: "Hemen Ara"
        },
        {
            icon: Mail,
            title: "E-posta",
            content: "info@altinyildizsk.com",
            subtitle: "24 saat içinde yanıt veriyoruz",
            color: "from-altinyildiz-blue-500 to-altinyildiz-blue-600",
            action: "E-posta Gönder"
        },
        {
            icon: Instagram,
            title: "Instagram",
            content: "@altinyildizsk",
            subtitle: "Güncel haberler ve fotoğraflar",
            color: "from-altinyildiz-pink-500 to-altinyildiz-purple-600",
            action: "Takip Et"
        },
        {
            icon: Facebook,
            title: "Facebook",
            content: "facebook.com/altinyildizsk",
            subtitle: "Topluluk ve etkinlikler",
            color: "from-altinyildiz-blue-600 to-altinyildiz-blue-700",
            action: "Sayfayı Ziyaret Et"
        }
    ]

    const quickActions = [
        {
            icon: Phone,
            title: "Hemen Ara",
            description: "Acil durumlar için",
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600"
        },
        {
            icon: MessageCircle,
            title: "WhatsApp",
            description: "Hızlı mesajlaşma",
            color: "from-altinyildiz-green-500 to-altinyildiz-green-600"
        },
        {
            icon: Mail,
            title: "E-posta",
            description: "Detaylı bilgi için",
            color: "from-altinyildiz-blue-500 to-altinyildiz-blue-600"
        },
        {
            icon: Calendar,
            title: "Randevu Al",
            description: "Yüz yüze görüşme",
            color: "from-altinyildiz-purple-500 to-altinyildiz-purple-600"
        }
    ]

    const workingHours = [
        { day: "Pazartesi - Cuma", hours: "09:00 - 18:00" },
        { day: "Cumartesi", hours: "09:00 - 15:00" },
        { day: "Pazar", hours: "Kapalı" }
    ]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-altinyildiz-green-50 via-altinyildiz-blue-50 to-altinyildiz-purple-50 dark:from-altinyildiz-green-900/20 dark:via-altinyildiz-blue-900/20 dark:to-altinyildiz-purple-900/20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium bg-altinyildiz-green-100 text-altinyildiz-green-800 dark:bg-altinyildiz-green-900/20 dark:text-altinyildiz-green-300 mb-6">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            İLETİŞİM
                        </div>

                        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
                            Bizimle İletişime Geçin
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Sorularınız için bizimle iletişime geçin. Size en kısa sürede dönüş yapacağız.
                            Altınyıldız İstanbul Spor Kulübü olarak, sporcularımız ve aileleri ile sürekli iletişim halindeyiz.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">İletişim Bilgileri</h2>
                        <p className="text-muted-foreground">Size ulaşabileceğiniz tüm kanallar</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {contactInfo.map((info, index) => {
                            const Icon = info.icon
                            return (
                                <div
                                    key={index}
                                    className="group text-center p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">{info.title}</h3>
                                    <p className="text-foreground font-medium mb-2">{info.content}</p>
                                    <p className="text-sm text-muted-foreground mb-4">{info.subtitle}</p>
                                    <button className={`px-4 py-2 bg-gradient-to-r ${info.color} text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200`}>
                                        {info.action}
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Quick Actions */}
            <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-6">Hızlı İletişim</h2>
                        <p className="text-muted-foreground">En hızlı şekilde bize ulaşın</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {quickActions.map((action, index) => {
                            const Icon = action.icon
                            return (
                                <button
                                    key={index}
                                    className={`group p-6 bg-white dark:bg-slate-800 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left`}
                                >
                                    <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-foreground mb-2">{action.title}</h3>
                                    <p className="text-muted-foreground text-sm">{action.description}</p>
                                </button>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-6">Mesaj Gönder</h2>
                            <p className="text-muted-foreground mb-8">
                                Sorularınız, önerileriniz veya kayıt işlemleri için aşağıdaki formu kullanabilirsiniz.
                            </p>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Ad *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-altinyildiz-gold-500 dark:bg-slate-700 dark:text-white transition-colors"
                                            placeholder="Adınız"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Soyad *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-altinyildiz-gold-500 dark:bg-slate-700 dark:text-white transition-colors"
                                            placeholder="Soyadınız"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        E-posta *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-altinyildiz-gold-500 dark:bg-slate-700 dark:text-white transition-colors"
                                        placeholder="ornek@email.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        Telefon
                                    </label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-altinyildiz-gold-500 dark:bg-slate-700 dark:text-white transition-colors"
                                        placeholder="0 5xx xxx xx xx"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        Konu *
                                    </label>
                                    <select
                                        required
                                        className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-altinyildiz-gold-500 dark:bg-slate-700 dark:text-white transition-colors"
                                    >
                                        <option value="">Konu seçin</option>
                                        <option value="voleybol-okulu">Voleybol Okulu</option>
                                        <option value="takim-bilgisi">Takım Bilgisi</option>
                                        <option value="tesis-bilgisi">Tesis Bilgisi</option>
                                        <option value="genel-bilgi">Genel Bilgi</option>
                                        <option value="diger">Diğer</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        Mesaj *
                                    </label>
                                    <textarea
                                        rows={5}
                                        required
                                        className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-altinyildiz-gold-500 dark:bg-slate-700 dark:text-white transition-colors resize-none"
                                        placeholder="Mesajınızı buraya yazın..."
                                    ></textarea>
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 hover:from-altinyildiz-gold-600 hover:to-altinyildiz-gold-700 text-white shadow-lg"
                                >
                                    <Send className="w-4 h-4 mr-2" />
                                    Mesaj Gönder
                                </Button>
                            </form>
                        </div>

                        {/* Map & Info */}
                        <div className="space-y-8">
                            {/* Address */}
                            <div className="bg-gradient-to-br from-altinyildiz-gold-50 to-altinyildiz-purple-50 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-purple-900/20 p-8 rounded-2xl border shadow-lg">
                                <div className="flex items-center mb-6">
                                    <MapPin className="w-8 h-8 text-altinyildiz-gold-500 mr-3" />
                                    <h3 className="text-2xl font-bold text-foreground">Adresimiz</h3>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold text-foreground mb-2">Soul Entertainment Spor Kompleksi</h4>
                                        <p className="text-muted-foreground">
                                            Koza Mahallesi 1638 sokak I blok No:21/2<br />
                                            İstanbul, TÜRKİYE
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                                        <h4 className="font-semibold text-foreground mb-3">Tesis Özellikleri:</h4>
                                        <div className="space-y-2">
                                            {[
                                                "Uluslararası standartlarda voleybol sahası",
                                                "9 m tavan yüksekliği ve profesyonel zemin",
                                                "Modern aydınlatma, ısıtma ve havalandırma",
                                                "25 kişilik veli izleme alanı",
                                                "Otopark ve sosyal alan imkânları"
                                            ].map((feature, index) => (
                                                <div key={index} className="flex items-center space-x-3">
                                                    <CheckCircle className="w-4 h-4 text-altinyildiz-gold-500 flex-shrink-0" />
                                                    <span className="text-sm text-muted-foreground">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Working Hours */}
                            <div className="bg-gradient-to-br from-altinyildiz-blue-50 to-altinyildiz-green-50 dark:from-altinyildiz-blue-900/20 dark:to-altinyildiz-green-900/20 p-8 rounded-2xl border shadow-lg">
                                <div className="flex items-center mb-6">
                                    <Clock className="w-8 h-8 text-altinyildiz-blue-500 mr-3" />
                                    <h3 className="text-2xl font-bold text-foreground">Çalışma Saatleri</h3>
                                </div>

                                <div className="space-y-3">
                                    {workingHours.map((schedule, index) => (
                                        <div key={index} className="flex justify-between items-center py-2">
                                            <span className="font-medium text-foreground">{schedule.day}</span>
                                            <span className="text-muted-foreground">{schedule.hours}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 p-4 bg-white dark:bg-slate-800 rounded-lg border">
                                    <p className="text-sm text-muted-foreground">
                                        <strong>Not:</strong> Acil durumlar için 7/24 WhatsApp hattımızdan bize ulaşabilirsiniz.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-br from-altinyildiz-gold-50 via-altinyildiz-purple-50 to-altinyildiz-pink-50 dark:from-altinyildiz-gold-900/20 dark:via-altinyildiz-purple-900/20 dark:to-altinyildiz-pink-900/20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-foreground mb-6">Hemen İletişime Geçin</h2>
                    <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                        Sorularınız için beklemeyin. Size en kısa sürede dönüş yapacağız ve
                        çocuğunuzun voleybol yolculuğuna başlaması için gerekli tüm bilgileri sağlayacağız.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-gradient-to-r from-altinyildiz-gold-500 to-altinyildiz-gold-600 hover:from-altinyildiz-gold-600 hover:to-altinyildiz-gold-700 text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center">
                            <Phone className="w-5 h-5 mr-2" />
                            Hemen Ara: 0 505 566 05 05
                        </button>
                        <button className="px-8 py-4 border-2 border-altinyildiz-purple-500 text-altinyildiz-purple-500 rounded-lg font-medium hover:bg-altinyildiz-purple-500 hover:text-white transition-all duration-200 flex items-center justify-center">
                            <MessageCircle className="w-5 h-5 mr-2" />
                            WhatsApp Mesaj
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
