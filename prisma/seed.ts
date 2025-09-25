import { PrismaClient, UserRole, UserStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Superadmin kullanıcısını oluştur
  const hashedPassword = await bcrypt.hash('Realidea463446!', 12)
  
  const superadmin = await prisma.user.upsert({
    where: { email: 'akarsu@echosym.com' },
    update: {},
    create: {
      email: 'akarsu@echosym.com',
      password: hashedPassword,
      fullName: 'Koray Akarsu',
      role: UserRole.SUPERADMIN,
      status: UserStatus.ACTIVE,
      phone: '+90 532 123 45 67',
      address: 'İstanbul, Türkiye',
    },
  })

  // Superadmin profili oluştur
  await prisma.userProfile.upsert({
    where: { userId: superadmin.id },
    update: {},
    create: {
      userId: superadmin.id,
      bio: 'Echosym AI & Digital Agency Kurucusu - Superadmin',
      preferences: {
        theme: 'dark',
        language: 'tr',
        notifications: true,
      },
      settings: {
        dashboard: {
          widgets: ['stats', 'recent-activities', 'quick-actions'],
        },
        security: {
          twoFactorEnabled: false,
          sessionTimeout: 30,
        },
      },
    },
  })

  // Örnek sayfalar oluştur
  const pages = [
    {
      title: 'Hakkımızda',
      slug: 'hakkimizda',
      content: 'Altınyıldız İstanbul Spor Kulübü hakkında bilgiler...',
      excerpt: 'Kulübümüz hakkında detaylı bilgiler',
      isPublished: true,
    },
    {
      title: 'Voleybol Okulu',
      slug: 'voleybol-okulu',
      content: 'Voleybol okulumuz hakkında bilgiler...',
      excerpt: 'Voleybol eğitimi ve programlarımız',
      isPublished: true,
    },
    {
      title: 'İletişim',
      slug: 'iletisim',
      content: 'İletişim bilgilerimiz...',
      excerpt: 'Bizimle iletişime geçin',
      isPublished: true,
    },
  ]

  for (const page of pages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: {},
      create: page,
    })
  }

  // Örnek SSS oluştur
  const faqs = [
    {
      question: 'Voleybol okuluna kaç yaşında başlanabilir?',
      answer: 'Voleybol okulumuza 6 yaşından itibaren başlanabilir. Yaş gruplarımız 6-9, 10-12, 13-15 ve 16+ şeklindedir.',
      order: 1,
    },
    {
      question: 'Antrenmanlar haftada kaç gün yapılıyor?',
      answer: 'Antrenmanlar hafta sonları 2.5 saat olarak yapılmaktadır. Toplam 10 aylık eğitim programımız bulunmaktadır.',
      order: 2,
    },
    {
      question: 'Tesis bilgileriniz nelerdir?',
      answer: 'Soul Entertainment Spor Kompleksi\'nde uluslararası standartlarda voleybol sahamız bulunmaktadır. 9m tavan yüksekliği ve profesyonel zemin ile hizmet vermekteyiz.',
      order: 3,
    },
  ]

  for (const faq of faqs) {
    await prisma.fAQ.create({
      data: faq,
    })
  }

  // Örnek başarılar oluştur
  const achievements = [
    {
      title: 'TVF Ligleri Şampiyonluğu',
      description: 'Çeşitli yaş kategorilerinde 10\'dan fazla şampiyonluk',
      year: 2023,
      category: 'Lig',
    },
    {
      title: 'Milli Takım Sporcuları',
      description: '50\'den fazla sporcumuz milli takımlarda ülkemizi temsil etti',
      year: 2023,
      category: 'Milli',
    },
    {
      title: 'Profesyonel Lig Oyuncuları',
      description: '200\'den fazla sporcumuz profesyonel liglerde oynuyor',
      year: 2023,
      category: 'Profesyonel',
    },
  ]

  for (const achievement of achievements) {
    await prisma.achievement.create({
      data: achievement,
    })
  }

  // Örnek tesis bilgisi oluştur
  await prisma.facility.create({
    data: {
      name: 'Soul Entertainment Spor Kompleksi',
      description: 'Uluslararası standartlarda voleybol sahası',
      address: 'Koza Mahallesi 1638 sokak I blok No:21/2 Esenyurt/İstanbul',
      capacity: 50,
    },
  })

  // Örnek antrenman programları oluştur
  const programs = [
    {
      name: 'Mini Voleybol (6-9 Yaş)',
      description: 'Voleybolun eğlenceli dünyasına ilk adım',
      ageGroup: '6-9',
      duration: 40,
    },
    {
      name: 'Temel Eğitim (10-12 Yaş)',
      description: 'Teknik becerilerin geliştirilmesi',
      ageGroup: '10-12',
      duration: 40,
    },
    {
      name: 'Orta Seviye (13-15 Yaş)',
      description: 'Taktiksel anlayış ve takım oyunu',
      ageGroup: '13-15',
      duration: 40,
    },
    {
      name: 'İleri Seviye (16+ Yaş)',
      description: 'Profesyonel sporculuğa ilk adımlar',
      ageGroup: '16+',
      duration: 40,
    },
  ]

  for (const program of programs) {
    await prisma.trainingProgram.create({
      data: program,
    })
  }

  console.log('✅ Seed data created successfully!')
  console.log('👤 Superadmin user created: akarsu@echosym.com')
  console.log('📄 Sample pages, FAQs, achievements, and programs created')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
