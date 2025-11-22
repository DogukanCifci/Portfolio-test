import { Language } from '../types';

export const translations = {
  tr: {
    nav: {
      services: 'Hizmetler',
      products: 'Ürünler',
      testimonials: 'Referanslar',
      contact: 'İletişim',
      getQuote: 'Teklif Al',
    },
    hero: {
      badge: 'Yeni Nesil Yazılım Ajansı',
      title: 'Dijital Dünyada',
      titleHighlight: 'İz Bırakın',
      desc: 'Karmaşık iş süreçlerini **Basit, Güçlü ve Estetik** web uygulamalarına dönüştürüyoruz. Ekibimiz, modern teknolojilerle işletmenize özel SaaS çözümleri üretir.',
      btnPrimary: 'Ürünümüzü İnceleyin',
      btnSecondary: 'Hemen Tanışalım',
    },
    techStack: 'KULLANDIĞIMIZ TEKNOLOJİLER',
    services: {
      title: 'Hizmetlerimiz',
      subtitle: 'Firmanızın dijital varlığını güçlendirmek için en son teknolojileri kullanıyoruz. Fikirden ürüne giden yolda tam destek.',
      items: [
        { title: 'Web Uygulamaları', desc: 'React ve Next.js ile yüksek performanslı, SEO dostu kurumsal çözümler.' },
        { title: 'Mobil Çözümler', desc: 'iOS ve Android için React Native ile geliştirilmiş native performanslı uygulamalar.' },
        { title: 'UI/UX Tasarım', desc: 'Kullanıcı deneyimini merkeze alan, modern ve estetik arayüz tasarımları.' },
        { title: 'Backend Sistemler', desc: 'Güvenli, ölçeklenebilir API mimarileri ve bulut tabanlı veritabanı yönetimi.' },
        { title: 'Siber Güvenlik', desc: 'Uygulamalarınız için uçtan uca şifreleme ve düzenli güvenlik denetimleri.' },
        { title: 'Dijital Dönüşüm', desc: 'İş süreçlerinizi dijital ortama taşıyarak verimliliğinizi artıran stratejiler.' }
      ]
    },
    process: {
      title: 'SÜRECİMİZ',
      subtitle: 'Başarıya Giden Yolculuk',
      steps: [
        { title: 'Keşif & Planlama', desc: 'Hedeflerinizi anlıyor ve stratejiyi belirliyoruz.' },
        { title: 'Tasarım & Prototip', desc: 'Kullanıcı deneyimini tasarlıyor ve görselleştiriyoruz.' },
        { title: 'Geliştirme', desc: 'Modern teknolojilerle fikrinizi koda döküyoruz.' },
        { title: 'Test & Yayına Alma', desc: 'Kapsamlı testler sonrası projenizi hayata geçiriyoruz.' }
      ]
    },
    builder: {
      badge: 'PROJE SİHİRBAZI',
      title: 'Projenizi Oluşturun',
      subtitle: 'İhtiyaçlarınıza en uygun dijital çözümü yapılandırın.',
      steps: {
        platform: 'Platform',
        focus: 'Odak',
        scale: 'Ölçek'
      },
      options: {
        web: 'Web Uygulaması', mobile: 'Mobil Uygulama', cross: 'Hibrit Çözüm',
        speed: 'Yüksek Performans', ui: 'Görsel Deneyim', security: 'Maksimum Güvenlik',
        mvp: 'MVP (Girişim)', biz: 'İşletme / Kobi', ent: 'Büyük Ölçekli'
      },
      result: {
        title: 'Konfigürasyon Tamamlandı',
        cta: 'Fiyat Teklifi Al'
      }
    },
    product: {
      badge: 'AMİRAL GEMİSİ ÜRÜNÜMÜZ',
      title: 'CoachMaster',
      subtitle: 'Eğitmenler ve Danışmanlar için geliştirdiğimiz bu portal, işinizi manuel takip yükünden kurtarıyor. **Termin, Ödeme, Fatura ve İletişim** tek bir modern arayüzde.',
      features: [
        { title: "Danışan Portalı", desc: "Her öğrenci için kişiselleştirilmiş gelişim takibi, dosya paylaşımı ve özel notlar alanı." },
        { title: "Akıllı Termin Yönetimi", desc: "Öğrenci talep eder, siz tek tıkla onaylarsınız. Sistem otomatik e-posta ve bildirim gönderir." },
        { title: "Entegre Mesajlaşma", desc: "WhatsApp karmaşasına son. Tüm koçluk görüşmeleri kayıt altında ve profesyonel bir ortamda." },
        { title: "Finans & E-Fatura", desc: "PayPal entegrasyonu ile ödeme alın, tek tuşla E-Rechnung oluşturup müşteriye iletin." }
      ],
      demoBtn: 'Demo Talep Edin',
      mockup: {
        overview: 'Genel Bakış',
        clients: 'Danışanlar',
        appointments: 'Terminler',
        messages: 'Mesajlar',
        finance: 'Finans',
        settings: 'Ayarlar',
        welcome: 'Hoşgeldin, Ali Hocam',
        activeClients: 'Aktif Danışan',
        monthlyEarnings: 'Bu Ayki Kazanç',
        pendingAppointments: 'Bekleyen Termin',
        waitingAction: 'İşlem Bekliyor',
        requests: 'Termin Talepleri',
        approve: 'Onayla',
        decline: 'Reddet',
        lastMessages: 'Son Mesajlar',
        invoiceCreated: 'E-Fatura Oluşturuldu'
      }
    },
    efficiency: {
      tag: 'Verimlilik Devrimi',
      title: 'Excel Dosyalarında Kaybolmayın',
      desc: 'İşletmenizi yönetmek için hala kağıt, kalem veya karmaşık tablolar mı kullanıyorsunuz? Dijital dönüşüm sandığınızdan daha yakın.',
      stats: {
        time: { val: '80%', label: 'Zaman Tasarrufu', sub: 'Otomasyon ile' },
        error: { val: '100%', label: 'Hatasız Veri', sub: 'İnsan hatasına son' }
      },
      btn: 'Profesyonelliğe Geçiş Yapın',
      mockup: {
        oldMethod: 'Eski Yöntem',
        manualInput: 'Manuel Giriş',
        systemActive: 'Sistem Aktif',
        autoSync: 'Otomatik Senkronizasyon'
      }
    },
    analytics: {
        badge: '3D GÖRSELLEŞTİRME',
        title: 'İşletmenizin Röntgnei',
        subtitle: 'Geleneksel 2D raporların ötesine geçin. Verilerinizi canlı, etkileşimli ve 3 boyutlu olarak analiz edin. Büyüme trendlerini anlık yakalayın.',
        stats: [
            { label: 'Aktif Kullanıcı', value: '1,284' },
            { label: 'Büyüme Oranı', value: '%24.5' },
            { label: 'Sistem Sağlığı', value: '%99.9' }
        ]
    },
    faq: {
      title: 'Sıkça Sorulan Sorular',
      subtitle: 'Aklındaki soru işaretlerini giderelim.',
      items: [
        { question: 'Proje teslim süresi ne kadar?', answer: 'Projenin kapsamına göre değişmekle birlikte, ortalama bir MVP için 4-8 hafta, kurumsal çözümler için 3-4 ay öngörüyoruz.' },
        { question: 'Ödeme koşulları nasıl?', answer: 'Genellikle %30 ön ödeme, %40 ara ödeme (tasarım onayı sonrası) ve %30 proje tesliminde talep ediyoruz.' },
        { question: 'Kendi sunucumu kullanabilir miyim?', answer: 'Elbette. İster kendi AWS/Azure hesabınızda, isterseniz bizim yönettiğimiz sunucularda barındırma sağlayabiliriz.' },
        { question: 'Sonradan özellik ekleyebilir miyiz?', answer: 'Evet, çevik (Agile) metodoloji ile çalışıyoruz. Proje tesliminden sonra bakım paketi kapsamında geliştirmelere devam edebiliriz.' }
      ]
    },
    contact: {
      title: 'Bir Projeniz mi Var?',
      titleHighlight: 'Hadi Konuşalım.',
      desc: 'İster yeni bir SaaS platformu, ister firmanız için kurumsal bir web sitesi. Size özel çözümler üretmek için buradayız.',
      labels: {
        email: 'Email',
        phone: 'Telefon',
        office: 'Ofis',
        name: 'Adınız Soyadınız',
        namePh: 'John Doe',
        emailPh: 'john@example.com',
        subject: 'Konu',
        message: 'Mesajınız',
        messagePh: 'Projenizden bahsedin...',
        send: 'Mesajı Gönder'
      },
      info: {
        phone: 'Telefon',
        office: 'Ofis'
      },
      subjects: ['Genel Bilgi', 'Proje Teklifi', 'Kariyer', 'Diğer']
    },
    footer: {
      contactTitle: 'İletişime Geçin',
      namePlaceholder: 'Adınız Soyadınız',
      emailPlaceholder: 'E-posta Adresiniz',
      subjectPlaceholder: 'Konu',
      messagePlaceholder: 'Mesajınız...',
      sendBtn: 'Mesajı Gönder',
      promoTitle: 'Geleceği Birlikte',
      promoSubtitle: 'İnşa Edelim',
      promoDesc: 'Fikirlerinizi gerçeğe dönüştürmek için sabırsızlanıyoruz. Modern teknolojiler ve uzman ekibimizle yanınızdayız.',
      emailLabel: 'BİZE YAZIN',
      phoneLabel: 'BİZİ ARAYIN',
      officeLabel: 'ZİYARET EDİN',
      rights: '© 2025 Nexus Digital. Tüm hakları saklıdır.'
    }
  },
  en: {
    nav: {
      services: 'Services',
      products: 'Products',
      testimonials: 'Testimonials',
      contact: 'Contact',
      getQuote: 'Get a Quote',
    },
    hero: {
      badge: 'Next Gen Software Agency',
      title: 'Make Your Mark',
      titleHighlight: 'In Digital World',
      desc: 'We transform complex business processes into **Simple, Powerful, and Aesthetic** web applications. Our team builds custom SaaS solutions with modern technologies.',
      btnPrimary: 'View Product',
      btnSecondary: 'Let\'s Meet',
    },
    techStack: 'OUR TECH STACK',
    services: {
      title: 'Our Services',
      subtitle: 'We use the latest technologies to strengthen your digital presence. Full support from idea to product.',
      items: [
        { title: 'Web Applications', desc: 'High-performance, SEO-friendly corporate solutions using React and Next.js.' },
        { title: 'Mobile Solutions', desc: 'Native performance apps developed with React Native for iOS and Android.' },
        { title: 'UI/UX Design', desc: 'Modern and aesthetic interface designs focusing on user experience.' },
        { title: 'Backend Systems', desc: 'Secure, scalable API architectures and cloud-based database management.' },
        { title: 'Cyber Security', desc: 'End-to-end encryption and regular security audits for your applications.' },
        { title: 'Digital Transformation', desc: 'Strategies that increase your efficiency by moving business processes to digital.' }
      ]
    },
    process: {
      title: 'OUR PROCESS',
      subtitle: 'Journey to Success',
      steps: [
        { title: 'Discovery & Planning', desc: 'We understand your goals and define the strategy.' },
        { title: 'Design & Prototype', desc: 'We design and visualize the user experience.' },
        { title: 'Development', desc: 'We turn your idea into code with modern technologies.' },
        { title: 'Test & Launch', desc: 'We bring your project to life after comprehensive testing.' }
      ]
    },
    builder: {
      badge: 'PROJECT WIZARD',
      title: 'Build Your Project',
      subtitle: 'Configure the digital solution that best suits your needs in a few steps.',
      steps: {
        platform: 'Platform',
        focus: 'Priority',
        scale: 'Scale'
      },
      options: {
        web: 'Web Application', mobile: 'Mobile App', cross: 'Hybrid Solution',
        speed: 'High Performance', ui: 'Visual Focus', security: 'Max Security',
        mvp: 'MVP (Startup)', biz: 'Business / SME', ent: 'Enterprise'
      },
      result: {
        title: 'Configuration Complete',
        cta: 'Get a Quote'
      }
    },
    product: {
      badge: 'OUR FLAGSHIP PRODUCT',
      title: 'CoachMaster',
      subtitle: 'The portal we developed for Instructors and Consultants saves you from the burden of manual tracking. **Scheduling, Payment, Invoicing and Communication** in a single modern interface.',
      features: [
        { title: "Client Portal", desc: "Personalized progress tracking, file sharing and private notes area for each student." },
        { title: "Smart Scheduling", desc: "Student requests, you approve with one click. The system sends automatic emails and notifications." },
        { title: "Integrated Messaging", desc: "No more WhatsApp chaos. All coaching calls are recorded in a professional environment." },
        { title: "Finance & E-Invoice", desc: "Receive payments with PayPal integration, create E-Rechnung with one click and send it to the customer." }
      ],
      demoBtn: 'Request Demo',
      mockup: {
        overview: 'Overview',
        clients: 'Clients',
        appointments: 'Appointments',
        messages: 'Messages',
        finance: 'Finance',
        settings: 'Settings',
        welcome: 'Welcome, Ali Coach',
        activeClients: 'Active Clients',
        monthlyEarnings: 'Monthly Earnings',
        pendingAppointments: 'Pending Apps',
        waitingAction: 'Pending Action',
        requests: 'Appointment Requests',
        approve: 'Approve',
        decline: 'Decline',
        lastMessages: 'Recent Messages',
        invoiceCreated: 'E-Invoice Created'
      }
    },
    efficiency: {
      tag: 'Efficiency Revolution',
      title: 'Don\'t Get Lost in Excel Files',
      desc: 'Do you still use paper, pen or complex spreadsheets to manage your business? Digital transformation is closer than you think.',
      stats: {
        time: { val: '80%', label: 'Time Savings', sub: 'With automation' },
        error: { val: '100%', label: 'Error Free', sub: 'No more human errors' }
      },
      btn: 'Switch to Professional',
      mockup: {
        oldMethod: 'Old Method',
        manualInput: 'Manual Input',
        systemActive: 'System Active',
        autoSync: 'Auto Sync'
      }
    },
    analytics: {
        badge: '3D VISUALIZATION',
        title: 'X-Ray of Your Business',
        subtitle: 'Go beyond traditional 2D reports. Analyze your data vividly, interactively, and in 3D. Catch growth trends instantly.',
        stats: [
            { label: 'Active Users', value: '1,284' },
            { label: 'Growth Rate', value: '24.5%' },
            { label: 'System Health', value: '99.9%' }
        ]
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Let\'s clear up the question marks.',
      items: [
        { question: 'How long is the delivery time?', answer: 'Depending on the scope, we estimate 4-8 weeks for an MVP and 3-4 months for corporate solutions.' },
        { question: 'What are the payment terms?', answer: 'We usually request 30% upfront, 40% interim (after design approval) and 30% upon project delivery.' },
        { question: 'Can I use my own server?', answer: 'Of course. We can provide hosting on your own AWS/Azure account or on servers managed by us.' },
        { question: 'Can we add features later?', answer: 'Yes, we work with Agile methodology. We can continue development under a maintenance package after delivery.' }
      ]
    },
    contact: {
      title: 'Have a Project?',
      titleHighlight: 'Let\'s Talk.',
      desc: 'Whether it\'s a new SaaS platform or a corporate website for your company. We are here to produce custom solutions for you.',
      labels: {
        email: 'Email',
        phone: 'Phone',
        office: 'Office',
        name: 'Full Name',
        namePh: 'John Doe',
        emailPh: 'john@example.com',
        subject: 'Subject',
        message: 'Message',
        messagePh: 'Tell us about your project...',
        send: 'Send Message'
      },
      info: {
        phone: 'Phone',
        office: 'Office'
      },
      subjects: ['General Inquiry', 'Project Proposal', 'Career', 'Other']
    },
    footer: {
      contactTitle: 'Get in Touch',
      namePlaceholder: 'Full Name',
      emailPlaceholder: 'Email Address',
      subjectPlaceholder: 'Subject',
      messagePlaceholder: 'Your Message...',
      sendBtn: 'Send Message',
      promoTitle: 'Let\'s Build',
      promoSubtitle: 'The Future Together',
      promoDesc: 'We can\'t wait to turn your ideas into reality. We are with you with modern technologies and our expert team.',
      emailLabel: 'WRITE TO US',
      phoneLabel: 'CALL US',
      officeLabel: 'VISIT US',
      rights: '© 2025 Nexus Digital. All rights reserved.'
    }
  },
  de: {
    nav: {
      services: 'Dienstleistungen',
      products: 'Produkte',
      testimonials: 'Referenzen',
      contact: 'Kontakt',
      getQuote: 'Angebot Einholen',
    },
    hero: {
      badge: 'Softwareagentur der nächsten Generation',
      title: 'Hinterlassen Sie Spuren',
      titleHighlight: 'In der digitalen Welt',
      desc: 'Wir verwandeln komplexe Geschäftsprozesse in **Einfache, Mächtige und Ästhetische** Webanwendungen. Unser Team erstellt maßgeschneiderte SaaS-Lösungen.',
      btnPrimary: 'Produkt Ansehen',
      btnSecondary: 'Treffen wir uns',
    },
    techStack: 'UNSERE TECHNOLOGIEN',
    services: {
      title: 'Unsere Dienstleistungen',
      subtitle: 'Wir nutzen die neuesten Technologien, um Ihre digitale Präsenz zu stärken. Volle Unterstützung von der Idee bis zum Produkt.',
      items: [
        { title: 'Webanwendungen', desc: 'Hochleistungsfähige, SEO-freundliche Unternehmenslösungen mit React und Next.js.' },
        { title: 'Mobile Lösungen', desc: 'Native Performance-Apps, entwickelt mit React Native für iOS und Android.' },
        { title: 'UI/UX Design', desc: 'Moderne und ästhetische Oberflächendesigns mit Fokus auf User Experience.' },
        { title: 'Backend-Systeme', desc: 'Sichere, skalierbare API-Architekturen und cloudbasiertes Datenbankmanagement.' },
        { title: 'Cybersicherheit', desc: 'Ende-zu-Ende-Verschlüsselung und regelmäßige Sicherheitsaudits für Ihre Anwendungen.' },
        { title: 'Digitale Transformation', desc: 'Strategien, die Ihre Effizienz durch die Digitalisierung von Geschäftsprozessen steigern.' }
      ]
    },
    process: {
      title: 'UNSER PROZESS',
      subtitle: 'Weg zum Erfolg',
      steps: [
        { title: 'Entdeckung & Planung', desc: 'Wir verstehen Ihre Ziele und definieren die Strategie.' },
        { title: 'Design & Prototyp', desc: 'Wir entwerfen und visualisieren das Benutzererlebnis.' },
        { title: 'Entwicklung', desc: 'Wir verwandeln Ihre Idee mit modernen Technologien in Code.' },
        { title: 'Test & Launch', desc: 'Nach umfangreichen Tests erwecken wir Ihr Projekt zum Leben.' }
      ]
    },
    builder: {
      badge: 'PROJEKT-ASSISTENT',
      title: 'Erstellen Sie Ihr Projekt',
      subtitle: 'Konfigurieren Sie in wenigen Schritten die digitale Lösung, die Ihren Bedürfnissen am besten entspricht.',
      steps: {
        platform: 'Plattform',
        focus: 'Priorität',
        scale: 'Skalierung'
      },
      options: {
        web: 'Webanwendung', mobile: 'Mobile App', cross: 'Hybrid-Lösung',
        speed: 'Hohe Leistung', ui: 'Visueller Fokus', security: 'Max. Sicherheit',
        mvp: 'MVP (Startup)', biz: 'KMU / Business', ent: 'Enterprise'
      },
      result: {
        title: 'Konfiguration Abgeschlossen',
        cta: 'Angebot Einholen'
      }
    },
    product: {
      badge: 'UNSER VORZEIGEPRODUKT',
      title: 'CoachMaster',
      subtitle: 'Das Portal, das wir für Trainer und Berater entwickelt haben, befreit Sie von der Last der manuellen Nachverfolgung. **Terminplanung, Zahlung, Rechnungsstellung und Kommunikation** in einer einzigen modernen Oberfläche.',
      features: [
        { title: "Klientenportal", desc: "Personalisierte Fortschrittsverfolgung, Dateifreigabe und privater Notizbereich für jeden Schüler." },
        { title: "Intelligente Terminplanung", desc: "Schüleranfragen bestätigen Sie mit einem Klick. Das System sendet automatische E-Mails und Benachrichtigungen." },
        { title: "Integrierte Nachrichten", desc: "Kein WhatsApp-Chaos mehr. Alle Coaching-Gespräche werden in einer professionellen Umgebung aufgezeichnet." },
        { title: "Finanzen & E-Rechnung", desc: "Empfangen Sie Zahlungen mit PayPal-Integration, erstellen Sie E-Rechnungen mit einem Klick und senden Sie sie an den Kunden." }
      ],
      demoBtn: 'Demo anfordern',
      mockup: {
        overview: 'Übersicht',
        clients: 'Klienten',
        appointments: 'Termine',
        messages: 'Nachrichten',
        finance: 'Finanzen',
        settings: 'Einstellungen',
        welcome: 'Willkommen, Ali Coach',
        activeClients: 'Aktive Klienten',
        monthlyEarnings: 'Monatliche Einnahmen',
        pendingAppointments: 'Ausstehende Termine',
        waitingAction: 'Warte auf Aktion',
        requests: 'Terminanfragen',
        approve: 'Genehmigen',
        decline: 'Ablehnen',
        lastMessages: 'Letzte Nachrichten',
        invoiceCreated: 'E-Rechnung erstellt'
      }
    },
    efficiency: {
      tag: 'Effizienz-Revolution',
      title: 'Verlieren Sie sich nicht in Excel',
      desc: 'Nutzen Sie immer noch Papier, Stift oder komplexe Tabellen? Die digitale Transformation ist näher als Sie denken.',
      stats: {
        time: { val: '80%', label: 'Zeitersparnis', sub: 'Mit Automatisierung' },
        error: { val: '100%', label: 'Fehlerfrei', sub: 'Keine menschlichen Fehler' }
      },
      btn: 'Zum Profi wechseln',
      mockup: {
        oldMethod: 'Alte Methode',
        manualInput: 'Manuelle Eingabe',
        systemActive: 'System Aktiv',
        autoSync: 'Auto-Sync'
      }
    },
    analytics: {
        badge: '3D VISUALISIERUNG',
        title: 'Röntgenbild Ihres Unternehmens',
        subtitle: 'Gehen Sie über traditionelle 2D-Berichte hinaus. Analysieren Sie Ihre Daten lebendig, interaktiv und in 3D. Erkennen Sie Wachstumstrends sofort.',
        stats: [
            { label: 'Aktive Nutzer', value: '1,284' },
            { label: 'Wachstumsrate', value: '24.5%' },
            { label: 'Systemstatus', value: '99.9%' }
        ]
    },
    faq: {
      title: 'Häufig gestellte Fragen',
      subtitle: 'Lassen Sie uns die Fragezeichen beseitigen.',
      items: [
        { question: 'Wie lange ist die Lieferzeit?', answer: 'Je nach Umfang schätzen wir 4-8 Wochen für ein MVP und 3-4 Monate für Unternehmenslösungen.' },
        { question: 'Wie sind die Zahlungsbedingungen?', answer: 'Wir fordern in der Regel 30% Vorauszahlung, 40% Zwischenzahlung (nach Designfreigabe) und 30% bei Projektübergabe.' },
        { question: 'Kann ich meinen eigenen Server verwenden?', answer: 'Natürlich. Wir können das Hosting auf Ihrem eigenen AWS/Azure-Konto oder auf von uns verwalteten Servern bereitstellen.' },
        { question: 'Können wir später Funktionen hinzufügen?', answer: 'Ja, wir arbeiten mit der Agile-Methodik. Wir können die Entwicklung im Rahmen eines Wartungspakets nach der Lieferung fortsetzen.' }
      ]
    },
    contact: {
      title: 'Haben Sie ein Projekt?',
      titleHighlight: 'Lass uns reden.',
      desc: 'Ob eine neue SaaS-Plattform oder eine Unternehmenswebsite. Wir sind hier, um maßgeschneiderte Lösungen für Sie zu produzieren.',
      labels: {
        email: 'E-Mail',
        phone: 'Telefon',
        office: 'Büro',
        name: 'Vor- und Nachname',
        namePh: 'Max Mustermann',
        emailPh: 'max@beispiel.de',
        subject: 'Betreff',
        message: 'Nachricht',
        messagePh: 'Erzählen Sie uns von Ihrem Projekt...',
        send: 'Nachricht Senden'
      },
      info: {
        phone: 'Telefon',
        office: 'Büro'
      },
      subjects: ['Allgemeine Anfrage', 'Projektvorschlag', 'Karriere', 'Sonstiges']
    },
    footer: {
      contactTitle: 'Kontaktieren Sie uns',
      namePlaceholder: 'Vor- und Nachname',
      emailPlaceholder: 'E-Mail-Adresse',
      subjectPlaceholder: 'Betreff',
      messagePlaceholder: 'Ihre Nachricht...',
      sendBtn: 'Nachricht Senden',
      promoTitle: 'Lassen Sie uns',
      promoSubtitle: 'Die Zukunft bauen',
      promoDesc: 'Wir können es kaum erwarten, Ihre Ideen in die Realität umzusetzen. Wir sind mit modernen Technologien und unserem Expertenteam an Ihrer Seite.',
      emailLabel: 'SCHREIB UNS',
      phoneLabel: 'RUF UNS AN',
      officeLabel: 'BESUCH UNS',
      rights: '© 2025 Nexus Digital. Alle Rechte vorbehalten.'
    }
  },
  ar: {
    nav: {
      services: 'خدماتنا',
      products: 'منتجاتنا',
      testimonials: 'آراء العملاء',
      contact: 'اتصل بنا',
      getQuote: 'احصل على عرض',
    },
    hero: {
      badge: 'وكالة برمجيات الجيل القادم',
      title: 'اترك بصمتك',
      titleHighlight: 'في العالم الرقمي',
      desc: 'نحول العمليات التجارية المعقدة إلى تطبيقات ويب **بسيطة وقوية وجميلة**. يقوم فريقنا بإنشاء حلول SaaS مخصصة باستخدام التقنيات الحديثة.',
      btnPrimary: 'شاهد المنتج',
      btnSecondary: 'دعنا نلتقي',
    },
    techStack: 'تقنياتنا',
    services: {
      title: 'خدماتنا',
      subtitle: 'نستخدم أحدث التقنيات لتعزيز وجودك الرقمي. دعم كامل من الفكرة إلى المنتج.',
      items: [
        { title: 'تطبيقات الويب', desc: 'حلول مؤسسية عالية الأداء وصديقة لمحركات البحث باستخدام React و Next.js.' },
        { title: 'حلول الجوال', desc: 'تطبيقات ذات أداء أصلي تم تطويرها باستخدام React Native لنظامي iOS و Android.' },
        { title: 'تصميم واجهة المستخدم', desc: 'تصميمات واجهة حديثة وجمالية تركز على تجربة المستخدم.' },
        { title: 'أنظمة الخلفية', desc: 'بنيات API آمنة وقابلة للتطوير وإدارة قواعد البيانات المستندة إلى السحابة.' },
        { title: 'الأمن السيبراني', desc: 'تشفير شامل وتدقيقات أمنية منتظمة لتطبيقاتك.' },
        { title: 'التحول الرقمي', desc: 'استراتيجيات تزيد من كفاءتك من خلال نقل العمليات التجارية إلى البيئة الرقمية.' }
      ]
    },
    process: {
      title: 'عمليتنا',
      subtitle: 'رحلة إلى النجاح',
      steps: [
        { title: 'الاكتشاف والتخطيط', desc: 'نحن نفهم أهدافك ونحدد الاستراتيجية.' },
        { title: 'التصميم والنموذج الأولي', desc: 'نقوم بتصميم وتصور تجربة المستخدم.' },
        { title: 'تطوير', desc: 'نحول فكرتك إلى كود باستخدام التقنيات الحديثة.' },
        { title: 'الاختبار والإطلاق', desc: 'نحن نجعل مشروعك ينبض بالحياة بعد اختبار شامل.' }
      ]
    },
    builder: {
      badge: 'معالج المشروع',
      title: 'بناء مشروعك',
      subtitle: 'قم بتكوين الحل الرقمي الذي يناسب احتياجاتك في بضع خطوات.',
      steps: {
        platform: 'المنصة',
        focus: 'الأولوية',
        scale: 'النطاق'
      },
      options: {
        web: 'تطبيق ويب', mobile: 'تطبيق جوال', cross: 'حل هجين',
        speed: 'أداء عالي', ui: 'تركيز بصري', security: 'أمان أقصى',
        mvp: 'MVP (ناشئة)', biz: 'أعمال / شركات', ent: 'مؤسسة'
      },
      result: {
        title: 'اكتمل التكوين',
        cta: 'احصل على عرض'
      }
    },
    product: {
      badge: 'منتجنا الرائد',
      title: 'CoachMaster',
      subtitle: 'البوابة التي طورناها للمدربين والاستشاريين تخلصك من عبء التتبع اليدوي. **الجدولة والدفع والفوترة والاتصالات** في واجهة حديثة واحدة.',
      features: [
        { title: "بوابة العملاء", desc: "تتبع التقدم الشخصي ومشاركة الملفات ومنطقة الملاحظات الخاصة لكل طالب." },
        { title: "الجدولة الذكية", desc: "يطلب الطالب، وتوافق بنقرة واحدة. يرسل النظام رسائل بريد إلكتروني وإشعارات تلقائية." },
        { title: "المراسلة المتكاملة", desc: "لا مزيد من فوضى واتساب. يتم تسجيل جميع مكالمات التدريب في بيئة مهنية." },
        { title: "المالية والفاتورة الإلكترونية", desc: "تلقي المدفوعات مع تكامل PayPal، وإنشاء الفاتورة الإلكترونية بنقرة واحدة وإرسالها إلى العميل." }
      ],
      demoBtn: 'طلب عرض توضيحي',
      mockup: {
        overview: 'نظرة عامة',
        clients: 'العملاء',
        appointments: 'المواعيد',
        messages: 'الرسائل',
        finance: 'المالية',
        settings: 'الإعدادات',
        welcome: 'مرحبا، المدرب علي',
        activeClients: 'العملاء النشطين',
        monthlyEarnings: 'الأرباح الشهرية',
        pendingAppointments: 'مواعيد معلقة',
        waitingAction: 'في انتظار الإجراء',
        requests: 'طلبات المواعيد',
        approve: 'موافقة',
        decline: 'رفض',
        lastMessages: 'الرسائل الأخيرة',
        invoiceCreated: 'تم إنشاء الفاتورة'
      }
    },
    efficiency: {
      tag: 'ثورة الكفاءة',
      title: 'لا تضيع في ملفات إكسل',
      desc: 'هل ما زلت تستخدم الورق والقلم أو الجداول المعقدة لإدارة عملك؟ التحول الرقمي أقرب مما تعتقد.',
      stats: {
        time: { val: '80%', label: 'توفير الوقت', sub: 'مع الأتمتة' },
        error: { val: '100%', label: 'خالية من الأخطاء', sub: 'لا مزيد من الأخطاء البشرية' }
      },
      btn: 'انتقل إلى الاحترافية',
      mockup: {
        oldMethod: 'الطريقة القديمة',
        manualInput: 'إدخال يدوي',
        systemActive: 'النظام نشط',
        autoSync: 'مزامنة تلقائية'
      }
    },
    analytics: {
        badge: 'تصور ثلاثي الأبعاد',
        title: 'أشعة سينية لعملك',
        subtitle: 'تجاوز التقارير التقليدية ثنائية الأبعاد. حلل بياناتك بشكل حي وتفاعلي وثلاثي الأبعاد. التقط اتجاهات النمو على الفور.',
        stats: [
            { label: 'المستخدمين النشطين', value: '1,284' },
            { label: 'معدل النمو', value: '24.5%' },
            { label: 'صحة النظام', value: '99.9%' }
        ]
    },
    faq: {
      title: 'أسئلة مكررة',
      subtitle: 'دعنا نزيل علامات الاستفهام.',
      items: [
        { question: 'كم هي مدة التسليم؟', answer: 'اعتمادًا على النطاق، نقدر 4-8 أسابيع لـ MVP و 3-4 أشهر للحلول المؤسسية.' },
        { question: 'ما هي شروط الدفع؟', answer: 'نطلب عادة 30٪ مقدمًا، و 40٪ دفعة مؤقتة (بعد الموافقة على التصميم) و 30٪ عند تسليم المشروع.' },
        { question: 'هل يمكنني استخدام الخادم الخاص بي؟', answer: 'بالطبع. يمكننا توفير الاستضافة على حساب AWS/Azure الخاص بك أو على خوادم مدارة من قبلنا.' },
        { question: 'هل يمكننا إضافة ميزات لاحقًا؟', answer: 'نعم، نحن نعمل بمنهجية Agile. يمكننا الاستمرار في التطوير ضمن حزمة صيانة بعد التسليم.' }
      ]
    },
    contact: {
      title: 'هل لديك مشروع؟',
      titleHighlight: 'لننتحدث.',
      desc: 'سواء كانت منصة SaaS جديدة أو موقع ويب للشركة. نحن هنا لإنتاج حلول مخصصة لك.',
      labels: {
        email: 'البريد الإلكتروني',
        phone: 'الهاتف',
        office: 'المكتب',
        name: 'الاسم الكامل',
        namePh: 'فلان الفلاني',
        emailPh: 'example@email.com',
        subject: 'الموضوع',
        message: 'الرسالة',
        messagePh: 'أخبرنا عن مشروعك...',
        send: 'إرسال الرسالة'
      },
      info: {
        phone: 'الهاتف',
        office: 'المكتب'
      },
      subjects: ['استفسار عام', 'اقتراح مشروع', 'وظائف', 'أخرى']
    },
    footer: {
      contactTitle: 'تواصل معنا',
      namePlaceholder: 'الاسم الكامل',
      emailPlaceholder: 'عنوان البريد الإلكتروني',
      subjectPlaceholder: 'الموضوع',
      messagePlaceholder: 'رسالتك...',
      sendBtn: 'إرسال الرسالة',
      promoTitle: 'دعنا نبني',
      promoSubtitle: 'المستقبل معًا',
      promoDesc: 'لا يمكننا الانتظار لتحويل أفكارك إلى واقع. نحن معك بأحدث التقنيات وفريقنا الخبير.',
      emailLabel: 'راسلنا',
      phoneLabel: 'اتصل بنا',
      officeLabel: 'زرنا',
      rights: '© 2025 Nexus Digital. جميع الحقوق محفوظة.'
    }
  }
};