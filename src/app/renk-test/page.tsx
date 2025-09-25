import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export default function RenkTestPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-foreground mb-4">Renk Test Sayfası</h1>
                    <p className="text-muted-foreground mb-6">Light/Dark mode renk testleri</p>
                    <ThemeToggle />
                </div>

                {/* Background & Foreground Test */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-background border border-border p-8 rounded-lg">
                        <h2 className="text-2xl font-bold text-foreground mb-4">Background & Foreground</h2>
                        <p className="text-foreground">Bu metin foreground renginde olmalı</p>
                        <p className="text-muted-foreground">Bu metin muted-foreground renginde olmalı</p>
                    </div>

                    <div className="bg-card border border-border p-8 rounded-lg">
                        <h2 className="text-2xl font-bold text-card-foreground mb-4">Card Background</h2>
                        <p className="text-card-foreground">Bu metin card-foreground renginde olmalı</p>
                    </div>
                </div>

                {/* Button Tests */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-foreground">Primary Buttons</h3>
                        <Button className="w-full">Default Button</Button>
                        <Button variant="default" className="w-full">Default Variant</Button>
                        <Button variant="destructive" className="w-full">Destructive</Button>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-foreground">Secondary Buttons</h3>
                        <Button variant="secondary" className="w-full">Secondary</Button>
                        <Button variant="outline" className="w-full">Outline</Button>
                        <Button variant="ghost" className="w-full">Ghost</Button>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-foreground">Kurumsal Renkler</h3>
                        <Button className="w-full bg-altinyildiz-gold-500 hover:bg-altinyildiz-gold-600 text-white">
                            Altınyıldız Gold
                        </Button>
                        <Button className="w-full bg-altinyildiz-purple-500 hover:bg-altinyildiz-purple-600 text-white">
                            Altınyıldız Purple
                        </Button>
                        <Button className="w-full bg-altinyildiz-pink-500 hover:bg-altinyildiz-pink-600 text-white">
                            Altınyıldız Pink
                        </Button>
                    </div>
                </div>

                {/* Color Palette Test */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    <div className="bg-altinyildiz-gold-500 p-4 rounded-lg text-white text-center">
                        <div className="font-bold">Gold 500</div>
                        <div className="text-sm">#FFD700</div>
                    </div>
                    <div className="bg-altinyildiz-purple-500 p-4 rounded-lg text-white text-center">
                        <div className="font-bold">Purple 500</div>
                        <div className="text-sm">#6A0DAD</div>
                    </div>
                    <div className="bg-altinyildiz-pink-500 p-4 rounded-lg text-white text-center">
                        <div className="font-bold">Pink 500</div>
                        <div className="text-sm">#FF4F8B</div>
                    </div>
                    <div className="bg-altinyildiz-gray-500 p-4 rounded-lg text-white text-center">
                        <div className="font-bold">Gray 500</div>
                        <div className="text-sm">#2E2E2E</div>
                    </div>
                </div>

                {/* Text Color Tests */}
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">Metin Renkleri</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-border rounded-lg">
                            <p className="text-foreground font-bold">text-foreground (Ana metin)</p>
                            <p className="text-muted-foreground">text-muted-foreground (İkincil metin)</p>
                            <p className="text-altinyildiz-gold-500 font-bold">text-altinyildiz-gold-500</p>
                            <p className="text-altinyildiz-purple-500 font-bold">text-altinyildiz-purple-500</p>
                            <p className="text-altinyildiz-pink-500 font-bold">text-altinyildiz-pink-500</p>
                        </div>
                        <div className="p-4 border border-border rounded-lg">
                            <p className="text-primary font-bold">text-primary</p>
                            <p className="text-secondary font-bold">text-secondary</p>
                            <p className="text-accent font-bold">text-accent</p>
                            <p className="text-destructive font-bold">text-destructive</p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}
