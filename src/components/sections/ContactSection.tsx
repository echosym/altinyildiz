import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Users, Calendar, Instagram, Facebook } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ContactSection() {
    const contactInfo = [
        {
            icon: Phone,
            title: "Telefon",
            content: "0 505 566 05 05",
            subtitle: "Pazartesi - Cuma: 09:00 - 18:00",
            color: "from-green-500 to-green-600"
        },
        {
            icon: Mail,
            title: "E-posta",
            content: "info@altinyildizsk.com",
            subtitle: "24 saat içinde yanıt veriyoruz",
            color: "from-blue-500 to-blue-600"
        },
        {
            icon: Instagram,
            title: "Instagram",
            content: "@altinyildizsk",
            subtitle: "Güncel haberler ve fotoğraflar",
            color: "from-pink-500 to-purple-600"
        },
        {
            icon: Facebook,
            title: "Facebook",
            content: "facebook.com/altinyildizsk",
            subtitle: "Topluluk ve etkinlikler",
            color: "from-blue-600 to-blue-700"
        }
    ]

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium bg-muted text-muted-foreground mb-6">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        İLETİŞİM
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                        Bizimle İletişime Geçin
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Sorularınız için bizimle iletişime geçin. Size en kısa sürede dönüş yapacağız.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-foreground mb-6">
                                İletişim Bilgileri
                            </h3>
                            <p className="text-muted-foreground mb-8">
                                Altınyıldız İstanbul Spor Kulübü olarak, sporcularımız ve aileleri ile sürekli iletişim halindeyiz.
                                Her türlü soru ve öneriniz için bize ulaşabilirsiniz.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {contactInfo.map((info, index) => {
                                const Icon = info.icon
                                return (
                                    <div
                                        key={index}
                                        className="group p-6 bg-card rounded-xl border border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                    >
                                        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg">
                                            <Icon className="w-6 h-6 text-primary-foreground" />
                                        </div>
                                        <h4 className="font-bold text-card-foreground mb-2">{info.title}</h4>
                                        <p className="text-card-foreground font-medium mb-1">{info.content}</p>
                                        <p className="text-sm text-muted-foreground">{info.subtitle}</p>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-muted p-6 rounded-xl border border-border">
                            <h4 className="font-bold text-foreground mb-4 flex items-center">
                                <Users className="w-5 h-5 mr-2 text-primary" />
                                Hızlı İletişim
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" className="justify-start">
                                    <Phone className="w-4 h-4 mr-2" />
                                    Hemen Ara
                                </Button>
                                <Button variant="outline" className="justify-start">
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    WhatsApp
                                </Button>
                                <Button variant="outline" className="justify-start">
                                    <Mail className="w-4 h-4 mr-2" />
                                    E-posta
                                </Button>
                                <Button variant="outline" className="justify-start">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Randevu Al
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-card p-8 rounded-2xl border border-border shadow-lg">
                        <h3 className="text-2xl font-bold text-card-foreground mb-6">
                            Mesaj Gönder
                        </h3>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-card-foreground mb-2">
                                        Ad *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground transition-colors"
                                        placeholder="Adınız"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-card-foreground mb-2">
                                        Soyad *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground transition-colors"
                                        placeholder="Soyadınız"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-card-foreground mb-2">
                                    E-posta *
                                </label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground transition-colors"
                                    placeholder="ornek@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-card-foreground mb-2">
                                    Telefon
                                </label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground transition-colors"
                                    placeholder="0 5xx xxx xx xx"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-card-foreground mb-2">
                                    Konu *
                                </label>
                                <select
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground transition-colors"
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
                                <label className="block text-sm font-medium text-card-foreground mb-2">
                                    Mesaj *
                                </label>
                                <textarea
                                    rows={5}
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground transition-colors resize-none"
                                    placeholder="Mesajınızı buraya yazın..."
                                ></textarea>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                            >
                                <Send className="w-4 h-4 mr-2" />
                                Mesaj Gönder
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
