import { motion } from "motion/react";
import { 
  Instagram, 
  Mail, 
  Twitter, 
  Briefcase, 
  GraduationCap, 
  Gamepad2, 
  Video, 
  PenTool, 
  Users,
  Sun,
  Moon,
  Globe
} from "lucide-react";
import { useEffect, useState } from "react";

const translations = {
  tr: {
    about: "Hakkımda",
    resume: "Özgeçmiş",
    contact: "İletişim",
    student: "22 Yaşında | Yeni Medya ve İletişim Öğrencisi",
    hello: "Merhaba, ben",
    p1: "Üsküdar Üniversitesi Yeni Medya ve İletişim 3. sınıf öğrencisiyim. Dijital medya, içerik üretimi ve özellikle oyun sektörü üzerine kendimi geliştirmekteyim. Riot Games Kampüs Elçisi olarak aktif görev alıyor, etkinlik organizasyonu ve topluluk yönetimi konularında deneyim kazanıyorum.",
    p2: "Kamera arkası üretim süreçlerine ilgi duyuyor; video çekimi ve kurgu/edit alanında kendimi geliştiriyorum. Bilgisayar oyunları ve oyun etkinlikleriyle yakından ilgileniyor, bu alanda kariyer hedefliyorum. Aynı zamanda çeşitli gönüllülük projelerinde aktif rol alarak sosyal sorumluluk bilincimi güçlendiriyor ve farklı alanlarda deneyim kazanmaya devam ediyorum.",
    contactMe: "İletişime Geç",
    viewResume: "Özgeçmişi Gör",
    education: "Eğitim",
    present: "Günümüz",
    uni: "Üsküdar Üniversitesi",
    faculty: "İletişim Fakültesi",
    department: "Yeni Medya ve İletişim Bölümü (3. Sınıf)",
    experience: "Deneyim",
    riot: "Riot Games Kampüs Elçisi",
    riotDesc: "Etkinlik organizasyonu ve topluluk yönetimi konularında aktif görev alarak deneyim kazanıyorum.",
    continuous: "Sürekli",
    volunteer: "Gönüllülük Projeleri",
    volunteerDesc: "Çeşitli gönüllülük projelerinde aktif rol alarak sosyal sorumluluk bilincimi güçlendiriyor ve farklı alanlarda deneyim kazanıyorum.",
    interests: "İlgi Alanları & Yetkinlikler",
    gaming: "Oyun Sektörü ve E-spor",
    gamingDesc: "Bilgisayar oyunları ve oyun etkinlikleriyle yakından ilgileniyor, bu alanda kariyer hedefliyorum.",
    video: "Video Çekimi ve Kurgu",
    videoDesc: "Kamera arkası üretim süreçlerine ilgi duyuyor; video çekimi ve kurgu/edit alanında kendimi geliştiriyorum.",
    digital: "Dijital İçerik Üretimi",
    digitalDesc: "Yeni medya platformları için yaratıcı ve etkileşimli içerikler üretiyorum.",
    community: "Etkinlik ve Topluluk Yönetimi",
    communityDesc: "Toplulukları bir araya getiren etkinlikler düzenliyor ve yönetiyorum.",
    contactDesc: "Projeler, işbirlikleri veya sadece sohbet etmek için bana aşağıdaki kanallardan ulaşabilirsiniz.",
    rights: "Tüm hakları saklıdır."
  },
  en: {
    about: "About",
    resume: "Resume",
    contact: "Contact",
    student: "22 Years Old | New Media and Communication Student",
    hello: "Hello, I'm",
    p1: "I am a 3rd-year New Media and Communication student at Üsküdar University. I am developing myself in digital media, content creation, and especially the gaming industry. I actively work as a Riot Games Campus Ambassador, gaining experience in event organization and community management.",
    p2: "I am interested in behind-the-scenes production processes; developing my skills in video shooting and editing. I am closely interested in computer games and gaming events, aiming for a career in this field. At the same time, I take an active role in various volunteering projects, strengthening my social responsibility awareness and continuing to gain experience in different fields.",
    contactMe: "Contact Me",
    viewResume: "View Resume",
    education: "Education",
    present: "Present",
    uni: "Üsküdar University",
    faculty: "Faculty of Communication",
    department: "New Media and Communication (3rd Year)",
    experience: "Experience",
    riot: "Riot Games Campus Ambassador",
    riotDesc: "Gaining experience by taking an active role in event organization and community management.",
    continuous: "Continuous",
    volunteer: "Volunteering Projects",
    volunteerDesc: "Taking an active role in various volunteering projects, strengthening my social responsibility awareness and gaining experience in different fields.",
    interests: "Interests & Skills",
    gaming: "Gaming Industry & E-sports",
    gamingDesc: "Closely interested in computer games and gaming events, aiming for a career in this field.",
    video: "Video Shooting & Editing",
    videoDesc: "Interested in behind-the-scenes production processes; developing my skills in video shooting and editing.",
    digital: "Digital Content Creation",
    digitalDesc: "Creating creative and interactive content for new media platforms.",
    community: "Event & Community Management",
    communityDesc: "Organizing and managing events that bring communities together.",
    contactDesc: "You can reach me through the channels below for projects, collaborations, or just to chat.",
    rights: "All rights reserved."
  }
};

export default function App() {
  const [activeSection, setActiveSection] = useState("hakkimda");
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<"tr" | "en">("tr");

  const t = translations[lang];

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hakkimda", "ozgecmis", "iletisim"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-50 font-sans selection:bg-indigo-200 dark:selection:bg-indigo-900 selection:text-indigo-900 dark:selection:text-indigo-100 transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-stone-950/80 backdrop-blur-md z-50 border-b border-stone-200 dark:border-stone-800 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-xl font-bold tracking-tight text-indigo-950 dark:text-indigo-300">
            ZED.
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase text-stone-500 dark:text-stone-400">
              {["hakkimda", "ozgecmis", "iletisim"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className={`hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
                    activeSection === item ? "text-indigo-600 dark:text-indigo-400" : ""
                  }`}
                >
                  {item === "hakkimda" ? t.about : item === "ozgecmis" ? t.resume : t.contact}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4 border-l border-stone-200 dark:border-stone-800 pl-6 ml-2">
              <button 
                onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
                className="flex items-center gap-1.5 text-sm font-bold text-stone-600 dark:text-stone-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                title="Dili Değiştir / Change Language"
              >
                <Globe className="w-4 h-4" />
                <span>{lang === 'tr' ? 'EN' : 'TR'}</span>
              </button>
              
              <button 
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                title="Temayı Değiştir / Toggle Theme"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero / Hakkımda Section */}
        <section id="hakkimda" className="min-h-[80vh] flex items-center py-20">
          <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 text-xs font-bold tracking-wider uppercase mb-6 transition-colors duration-300">
                {t.student}
              </div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 dark:text-stone-50 leading-[1.1] mb-6 tracking-tight transition-colors duration-300">
                {t.hello} <br />
                <span className="text-indigo-600 dark:text-indigo-400">Zeynep Ebrar Doğan</span>
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed mb-8 transition-colors duration-300">
                {t.p1}
              </p>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed mb-8 transition-colors duration-300">
                {t.p2}
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => scrollTo("iletisim")}
                  className="px-8 py-4 bg-indigo-600 dark:bg-indigo-500 text-white rounded-full font-medium hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
                >
                  {t.contactMe}
                </button>
                <button 
                  onClick={() => scrollTo("ozgecmis")}
                  className="px-8 py-4 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 border border-stone-200 dark:border-stone-700 rounded-full font-medium hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                >
                  {t.viewResume}
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden relative z-10 shadow-2xl dark:shadow-stone-900/50">
                <img 
                  src="https://i.imgur.com/mtyKPEB.jpg" 
                  alt="Zeynep Ebrar Doğan" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -inset-4 bg-indigo-100 dark:bg-indigo-900/30 rounded-3xl -z-10 transform rotate-3 transition-colors duration-300"></div>
              <div className="absolute -inset-4 bg-stone-200 dark:bg-stone-800/50 rounded-3xl -z-20 transform -rotate-2 transition-colors duration-300"></div>
            </motion.div>
          </div>
        </section>

        {/* Özgeçmiş Section */}
        <section id="ozgecmis" className="py-24 bg-white dark:bg-stone-950 transition-colors duration-300">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-50 mb-4 transition-colors duration-300">{t.resume}</h2>
              <div className="w-20 h-1 bg-indigo-600 dark:bg-indigo-500 rounded-full"></div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-16">
              {/* Education & Experience */}
              <div className="space-y-12">
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-50 transition-colors duration-300">{t.education}</h3>
                  </div>
                  <div className="relative pl-8 border-l-2 border-stone-100 dark:border-stone-800 space-y-8 transition-colors duration-300">
                    <div className="relative">
                      <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white dark:bg-stone-950 border-4 border-indigo-600 dark:border-indigo-400 transition-colors duration-300"></div>
                      <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-1 transition-colors duration-300">2021 - {t.present}</div>
                      <h4 className="text-lg font-bold text-stone-900 dark:text-stone-50 transition-colors duration-300">{t.uni}</h4>
                      <p className="text-stone-600 dark:text-stone-400 transition-colors duration-300">{t.faculty}</p>
                      <p className="text-stone-500 dark:text-stone-500 text-sm mt-1 transition-colors duration-300">{t.department}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <Briefcase className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-50 transition-colors duration-300">{t.experience}</h3>
                  </div>
                  <div className="relative pl-8 border-l-2 border-stone-100 dark:border-stone-800 space-y-8 transition-colors duration-300">
                    <div className="relative">
                      <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white dark:bg-stone-950 border-4 border-indigo-600 dark:border-indigo-400 transition-colors duration-300"></div>
                      <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-1 transition-colors duration-300">{t.present}</div>
                      <h4 className="text-lg font-bold text-stone-900 dark:text-stone-50 transition-colors duration-300">{t.riot}</h4>
                      <p className="text-stone-600 dark:text-stone-400 mt-2 transition-colors duration-300">
                        {t.riotDesc}
                      </p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white dark:bg-stone-950 border-4 border-stone-300 dark:border-stone-700 transition-colors duration-300"></div>
                      <div className="text-sm font-bold text-stone-500 dark:text-stone-500 mb-1 transition-colors duration-300">{t.continuous}</div>
                      <h4 className="text-lg font-bold text-stone-900 dark:text-stone-50 transition-colors duration-300">{t.volunteer}</h4>
                      <p className="text-stone-600 dark:text-stone-400 mt-2 transition-colors duration-300">
                        {t.volunteerDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interests & Skills */}
              <div>
                <div className="bg-stone-50 dark:bg-stone-900/50 rounded-3xl p-8 border border-stone-100 dark:border-stone-800 transition-colors duration-300">
                  <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-50 mb-8 transition-colors duration-300">{t.interests}</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 transition-colors duration-300">
                        <Gamepad2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-stone-900 dark:text-stone-50 mb-1 transition-colors duration-300">{t.gaming}</h4>
                        <p className="text-stone-600 dark:text-stone-400 text-sm transition-colors duration-300">{t.gamingDesc}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 transition-colors duration-300">
                        <Video className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-stone-900 dark:text-stone-50 mb-1 transition-colors duration-300">{t.video}</h4>
                        <p className="text-stone-600 dark:text-stone-400 text-sm transition-colors duration-300">{t.videoDesc}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 transition-colors duration-300">
                        <PenTool className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-stone-900 dark:text-stone-50 mb-1 transition-colors duration-300">{t.digital}</h4>
                        <p className="text-stone-600 dark:text-stone-400 text-sm transition-colors duration-300">{t.digitalDesc}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 transition-colors duration-300">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-stone-900 dark:text-stone-50 mb-1 transition-colors duration-300">{t.community}</h4>
                        <p className="text-stone-600 dark:text-stone-400 text-sm transition-colors duration-300">{t.communityDesc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* İletişim Section */}
        <section id="iletisim" className="py-24 bg-indigo-950 dark:bg-black text-white transition-colors duration-300">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-serif font-bold mb-4">{t.contact}</h2>
              <div className="w-20 h-1 bg-indigo-500 rounded-full mx-auto mb-12"></div>
              
              <p className="text-indigo-200 dark:text-stone-400 text-lg max-w-2xl mx-auto mb-12 transition-colors duration-300">
                {t.contactDesc}
              </p>

              <div className="flex justify-center gap-6 mb-16">
                <a 
                  href="https://x.com/zeyzeyimsii" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-16 h-16 rounded-full bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors"
                >
                  <Twitter className="w-6 h-6" />
                </a>
                <a 
                  href="https://www.instagram.com/zeyzeyimsii/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-16 h-16 rounded-full bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="mailto:zeynep.ebrar.dogan@example.com" 
                  className="w-16 h-16 rounded-full bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors"
                >
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-indigo-950 dark:bg-black border-t border-white/10 py-8 text-center text-indigo-300 dark:text-stone-500 text-sm transition-colors duration-300">
        <p>© {new Date().getFullYear()} Zeynep Ebrar Doğan. {t.rights}</p>
      </footer>
    </div>
  );
}
