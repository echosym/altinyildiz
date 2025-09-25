import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Star, Trophy, Users, ArrowRight, Play } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Altınyıldız İstanbul Spor Kulübü Voleybol Takımı"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70 dark:bg-black/80" />
      </div>

      <div className="relative container mx-auto px-4 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-sm font-medium bg-white/10 text-white backdrop-blur-sm">
                <Star className="w-4 h-4 mr-2" />
                21 Yıllık Deneyim
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl drop-shadow-lg">
                Yıldızların Işığını
                <span className="block text-primary drop-shadow-lg">
                  Sahaya Taşıyoruz
                </span>
              </h1>

              <p className="text-xl text-white/95 max-w-2xl drop-shadow-md">
                Altınyıldız İstanbul Spor Kulübü olarak, gençlerin hayallerini umutla büyüten bir aileyiz.
                Sadece voleybol öğreten değil, yaşam boyu yol gösterecek değerler kazandıran bir kulüp.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white drop-shadow-md">500+</div>
                <div className="text-sm text-white/90 drop-shadow-sm">Sporcu</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white drop-shadow-md">21</div>
                <div className="text-sm text-white/90 drop-shadow-sm">Yıl Deneyim</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white drop-shadow-md">4</div>
                <div className="text-sm text-white/90 drop-shadow-sm">Yaş Grubu</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/voleybol-okulu">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                  Voleybol Okulu
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/hakkimizda">
                <Button variant="outline" size="lg" className="border-2">
                  <Play className="mr-2 h-4 w-4" />
                  Hakkımızda
                </Button>
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative mx-auto w-full max-w-lg">
              {/* Main Card */}
              <div className="relative rounded-2xl bg-white/10 backdrop-blur-sm p-8 shadow-2xl border border-white/20">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">TVF Ligleri</h3>
                      <p className="text-sm text-white/80">Resmi liglerde mücadele</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                      <Star className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">Milli Takım</h3>
                      <p className="text-sm text-white/80">Sporcu yetiştirme</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">Yüzlerce Sporcu</h3>
                      <p className="text-sm text-white/80">Büyük aile</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary rounded-full opacity-20 animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary rounded-full opacity-20 animate-pulse delay-1000" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
