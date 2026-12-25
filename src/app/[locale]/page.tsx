import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import PhonePopup from "@/components/PhonePopup";
import EmailPopup from "@/components/EmailPopup";

const PageTransition = dynamic(() => import("@/components/animations/PageTransition"), {
  loading: () => <div className="min-h-screen theme-surface" />,
});

const ScrollReveal = dynamic(() => import("@/components/animations/ScrollReveal"));
const StaggerContainer = dynamic(() => import("@/components/animations/StaggerContainer"));
const StaggerItem = dynamic(() => import("@/components/animations/StaggerItem"));
const AnimatedButton = dynamic(() => import("@/components/animations/AnimatedButton"));
const HeroSection = dynamic(() => import("@/components/animations/HeroSection"));

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();
  const isFr = locale === "fr";

  const skillGroups = [
    {
      title: isFr ? "Systèmes embarqués & IoT" : "Embedded Systems & IoT",
      skills: ["ESP32", "ESP32-CAM", "Raspberry Pi", "Arduino", "MQTT", "I²C", "SPI", "UART"],
    },
    {
      title: isFr ? "Vision, robotique & Edge AI" : "Vision, Robotics & Edge AI",
      skills: [
        "Python",
        "OpenCV",
        "TensorFlow",
        "TinyML",
        "Scikit-learn",
        isFr ? "ROS 2 (notions)" : "ROS 2 (fundamentals)",
      ],
    },
    {
      title: isFr ? "Signal & électronique numérique" : "Signal & Digital Electronics",
      skills: [
        "MATLAB",
        "Simulink",
        "FIR / IIR",
        "VHDL",
        "FPGA",
        "Intel Quartus",
        "Proteus",
        "EasyEDA",
      ],
    },
    {
      title: isFr ? "Programmation" : "Programming",
      skills: ["C", "C++", "Python", "Java", "SQL", "JavaScript"],
    },
    {
      title: isFr ? "Données & Cloud" : "Data & Cloud",
      skills: ["Apache Spark", "Kafka", "Apache Hudi", "MinIO", "AWS S3", "AWS Lambda", "Docker"],
    },
    {
      title: isFr ? "Outils & intégration" : "Tools & Integration",
      skills: ["Git", "GitHub", "Linux / WSL", "Flask", "FastAPI", "Streamlit", "VS Code"],
    },
  ];

  const education = [
    {
      date: "2025 – 2027",
      degree: isFr
        ? "Master 2 d’Excellence en Ingénierie Informatique et Systèmes Embarqués (IISE)"
        : "Final-year Master of Excellence in Computer Engineering and Embedded Systems (IISE)",
      school: isFr
        ? "Université Ibn Zohr – Faculté des Sciences, Agadir"
        : "Ibn Zohr University – Faculty of Sciences, Agadir",
      detail: isFr
        ? "Vision Robotique et Artificielle, Systèmes Embarqués, IoT, Programmation Python Avancée, FPGA/VHDL, Traitement du Signal"
        : "Robotics & Computer Vision, Embedded Systems, IoT, Advanced Python Programming, FPGA/VHDL, Signal Processing",
    },
    {
      date: "2024 – 2025",
      degree: isFr
        ? "Licence d’Excellence en Ingénierie Informatique et Systèmes Embarqués"
        : "Bachelor’s Degree of Excellence in Computer Engineering and Embedded Systems",
      school: isFr
        ? "Université Ibn Zohr – Faculté des Sciences, Agadir"
        : "Ibn Zohr University – Faculty of Sciences, Agadir",
      detail: isFr
        ? "IoT, Data Science, Systèmes Embarqués et Intelligence Artificielle"
        : "IoT, Data Science, Embedded Systems and Artificial Intelligence",
    },
    {
      date: "2022 – 2024",
      degree: isFr
        ? "DEUG – Sciences Mathématiques et Informatique"
        : "General University Studies Degree in Mathematics and Computer Science",
      school: isFr
        ? "Université Ibn Zohr – Faculté des Sciences Appliquées, Aït Melloul"
        : "Ibn Zohr University – Faculty of Applied Sciences, Aït Melloul",
      detail: isFr
        ? "Programmation, Algorithmique, Structures de Données, Mathématiques, Architecture des Ordinateurs et Bases de Données"
        : "Programming, Algorithms & Data Structures, Mathematics, Computer Architecture and Database Fundamentals",
    },
    {
      date: "2021 – 2022",
      degree: isFr
        ? "Baccalauréat Sciences Mathématiques A – Option Français"
        : "High School Diploma in Mathematical Sciences – French Option",
      school: isFr ? "Lycée Al Majd, Aït Melloul" : "Al Majd High School, Aït Melloul",
      detail: "",
    },
  ];
  type Project = {
    key: string;
    stack: string[];
    github?: string;
    image?: string;
    diagram?: string[];
    label?: string;
  };
  const projects: Project[] = [
    {
      key: "smartsort",
      stack: ["Raspberry Pi 4", "ESP32-CAM", "Python", "OpenCV", "Sensors"],
      diagram: ["ESP32-CAM", "Raspberry Pi", isFr ? "Tri robotisé" : "Robot sorting"],
      label: "01 / EMBEDDED VISION",
    },
    {
      key: "aegis",
      stack: ["ESP32", "MQTT", "TinyML", "I²C", "Streamlit"],
      github: "https://github.com/NouraAbakri-05/AEGIS-EDGE",
      diagram: ["ESP32", "MQTT", "TinyML", "IoT"],
      label: "02 / EDGE AI",
    },
    {
      key: "dsp",
      stack: ["MATLAB", "Simulink", "FIR", "IIR", "SNR", "MSE"],
      diagram: [
        isFr ? "Audio bruité" : "Noisy audio",
        "FIR / IIR",
        isFr ? "Évaluation" : "Evaluation",
      ],
      label: "03 / SIGNAL PROCESSING",
    },
    {
      key: "smartgrid",
      stack: ["MinIO", "Apache Hudi", "Spark", "Kafka", "Airflow"],
      diagram: ["Bronze", "Silver", "Gold"],
      label: "04 / DATA ENGINEERING",
    },
    {
      key: "cloud",
      stack: ["AWS S3", "AWS Lambda", "Python", "Pillow"],
      diagram: ["S3", "Lambda", "S3"],
      label: "05 / CLOUD COMPUTING",
    },
    {
      key: "project_3",
      stack: ["Python", "Flask", "Scikit-learn", "Proteus", "IoT"],
      github: "https://github.com/NouraAbakri-05/AquaSmart-Agri",
      image: "/aquasmart-project.png",
    },
    {
      key: "project_2",
      stack: ["Python", "FastAPI", "Streamlit", "IoT Security"],
      github: "https://github.com/NouraAbakri-05/RISK-ANALYZER-PROJECT-",
      image: "/risk-analyzer-project.png",
    },
    {
      key: "project_1",
      stack: ["Java", "Java RMI", "Spring Boot", "MySQL", "REST API"],
      github: "https://github.com/NouraAbakri-05/SuperMaroc-Distributed-System",
      image: "/supermaroc-project.png",
    },
  ];
  const certifications = [
    { title: "MATLAB Onramp", issuer: "MathWorks", year: "2026" },
    { title: "Simulink Onramp", issuer: "MathWorks", year: "2026" },
    {
      title: "Machine Learning with Python",
      issuer: "freeCodeCamp",
      year: "2026",
    },
    {
      title: "Elements of AI",
      issuer: "University of Helsinki",
      year: "2026",
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen theme-surface">
        <SiteHeader isHome variant="dark" locale={locale} />

        {/* HERO */}
        <section className="px-6 pt-20 pb-28">
          <div className="max-w-6xl mx-auto">
            <HeroSection className="hero-content">
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-accent font-semibold tracking-[0.2em] uppercase mb-5">
                  {isFr
                    ? "Ingénierie • Systèmes embarqués • IoT • IA"
                    : "Engineering • Embedded Systems • IoT • AI"}
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 hero-title">
                  {t("hero.greeting")}{" "}
                  <span className="text-accent-gradient">{t("hero.name")}</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-300 mb-5 hero-subtitle">
                  {t("hero.subtitle")}
                </p>

                <div className="inline-flex flex-wrap justify-center items-center gap-2 rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent mb-6">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
                  {isFr
                    ? "Disponible pour un stage PFE · 15 février 2027 · 4 à 6 mois"
                    : "Available for a final-year internship · 15 February 2027 · 4–6 months"}
                </div>
                <p className="text-gray-300 max-w-2xl mx-auto mb-9">
                  {isFr
                    ? "Je souhaite approfondir la conception de systèmes connectés et intelligents, de l’acquisition des capteurs à la vision embarquée et au traitement du signal."
                    : "I am interested in connected intelligent systems, from sensor acquisition and embedded vision to digital signal processing."}
                </p>

                <div className="flex flex-wrap gap-4 justify-center hero-cta">
                  <AnimatedButton
                    href="#projects"
                    className="btn-accent px-7 py-3 rounded-lg font-semibold"
                  >
                    {isFr ? "Voir mes projets" : "View My Projects"}
                  </AnimatedButton>

                  <AnimatedButton
                    href="#contact"
                    className="border border-accent text-accent px-7 py-3 rounded-lg font-semibold"
                  >
                    {isFr ? "Me contacter" : "Contact Me"}
                  </AnimatedButton>

                  <AnimatedButton
                    href={isFr ? "/cv-noura-abakri-fr-2027.pdf" : "/cv-noura-abakri-en-2027.pdf"}
                    className="border border-accent text-accent px-7 py-3 rounded-lg font-semibold"
                  >
                    {isFr ? "Télécharger mon CV (FR) ↓" : "Download my CV (EN) ↓"}
                  </AnimatedButton>

                  <AnimatedButton
                    href="https://github.com/NouraAbakri-05"
                    className="border border-accent text-accent px-7 py-3 rounded-lg font-semibold"
                  >
                    GitHub ↗
                  </AnimatedButton>

                  <AnimatedButton
                    href="https://www.linkedin.com/in/noura-abakri-17a952277/"
                    className="border border-accent text-accent px-7 py-3 rounded-lg font-semibold"
                  >
                    LinkedIn ↗
                  </AnimatedButton>
                </div>
              </div>
            </HeroSection>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-12 items-center">
                <div className="flex justify-center">
                  <div className="relative w-72 h-80 md:w-80 md:h-96">
                    <div className="absolute -inset-3 accent-gradient-bg rounded-3xl opacity-30 blur-xl" />

                    <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[var(--panel-border)] shadow-2xl">
                      <img
                        src="/noura-profile.jpg"
                        alt="Noura Abakri"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 theme-panel px-5 py-3 whitespace-nowrap shadow-xl">
                      <p className="text-white font-semibold text-center">Noura Abakri</p>
                      <p className="text-accent text-xs text-center mt-1">
                        Embedded Systems • IoT • AI
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-accent font-semibold mb-3">
                    {isFr ? "QUI SUIS-JE ?" : "WHO I AM"}
                  </p>

                  <h2 className="text-4xl font-bold text-white mb-6">{t("about.title")}</h2>

                  <div className="text-gray-300 space-y-4 text-lg leading-relaxed">
                    <p>{t("about.description_1")}</p>
                    <p>{t("about.description_2")}</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
                    <div className="theme-panel p-4">
                      <div className="text-2xl font-bold text-accent">{projects.length}</div>
                      <div className="text-sm text-gray-400">
                        {isFr ? "Projets principaux" : "Featured Projects"}
                      </div>
                    </div>

                    <div className="theme-panel p-4">
                      <div className="text-2xl font-bold text-accent">{certifications.length}</div>
                      <div className="text-sm text-gray-400">Certifications</div>
                    </div>

                    <div className="theme-panel p-4 col-span-2 sm:col-span-1">
                      <div className="text-2xl font-bold text-accent">5</div>
                      <div className="text-sm text-gray-400">{isFr ? "Langues" : "Languages"}</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <p className="text-accent text-center font-semibold mb-3">
                {isFr ? "COMPÉTENCES ACADÉMIQUES" : "ACADEMIC TECHNICAL SKILLS"}
              </p>

              <h2 className="text-4xl font-bold text-white text-center mb-12">
                {isFr ? "Compétences" : "Skills"}
              </h2>
            </ScrollReveal>

            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillGroups.map((group) => (
                <StaggerItem key={group.title}>
                  <div className="theme-panel p-6 h-full">
                    <h3 className="text-xl font-semibold text-white mb-5">{group.title}</h3>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-gray-800 text-accent px-3 py-1.5 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <p className="text-accent text-center font-semibold mb-3">
                {isFr ? "CE QUE J’AI CONSTRUIT" : "WHAT I'VE BUILT"}
              </p>

              <h2 className="text-4xl font-bold text-white text-center mb-12">
                {t("projects.title")}
              </h2>
            </ScrollReveal>

            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <StaggerItem key={project.key}>
                  <article className="theme-panel overflow-hidden h-full flex flex-col">
                    {project.image ? (
                      <div className="h-48 overflow-hidden bg-gray-900">
                        <img
                          src={project.image}
                          alt={t(`projects.${project.key}.title`)}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-slate-950 border-b border-white/10 p-5 flex flex-col justify-between overflow-hidden">
                        <p className="text-xs tracking-widest font-mono text-teal-300">
                          {project.label}
                        </p>
                        <div
                          className="flex flex-wrap gap-2 items-center justify-center"
                          aria-hidden="true"
                        >
                          {project.diagram?.map((node, index) => (
                            <span
                              key={`${node}-${index}`}
                              className="inline-flex items-center gap-2"
                            >
                              {index > 0 && <span className="text-teal-400">→</span>}
                              <span className="rounded-lg border border-teal-400/40 bg-teal-950/60 py-1.5 px-2 text-xs font-mono text-white">
                                {node}
                              </span>
                            </span>
                          ))}
                        </div>
                        <p className="text-[10px] uppercase tracking-widest text-slate-400">
                          {isFr
                            ? "Schéma de principe · Projet académique"
                            : "Concept diagram · Academic project"}
                        </p>
                      </div>
                    )}

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {t(`projects.${project.key}.title`)}
                      </h3>

                      <p className="text-gray-400 mb-5 flex-1">
                        {t(`projects.${project.key}.description`)}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs border border-gray-700 text-gray-300 px-2.5 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.github ? (
                        <AnimatedButton
                          href={project.github}
                          className="text-accent font-semibold inline-flex min-h-11 items-center"
                        >
                          {t("projects.source_code")}
                        </AnimatedButton>
                      ) : (
                        <span className="text-sm text-gray-400">
                          {isFr ? "Projet universitaire" : "University project"}
                        </span>
                      )}
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="px-6 py-20">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal>
              <p className="text-accent text-center font-semibold mb-3">
                {isFr ? "PARCOURS ACADÉMIQUE" : "ACADEMIC JOURNEY"}
              </p>

              <h2 className="text-4xl font-bold text-white text-center mb-12">
                {isFr ? "Formation" : "Education"}
              </h2>
            </ScrollReveal>

            <div className="space-y-6">
              {education.map((item) => (
                <ScrollReveal key={`${item.date}-${item.degree}`}>
                  <div className="theme-panel p-6 md:p-8 border-l-4 border-accent">
                    <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-3">
                      <h3 className="text-xl font-semibold text-white">{item.degree}</h3>

                      <span className="text-accent font-semibold whitespace-nowrap">
                        {item.date}
                      </span>
                    </div>

                    <p className="text-gray-300 mb-2">{item.school}</p>

                    {item.detail && <p className="text-gray-500 text-sm">{item.detail}</p>}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="px-6 py-20">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal>
              <p className="text-accent text-center font-semibold mb-3">
                {isFr ? "APPRENTISSAGE CONTINU" : "CONTINUOUS LEARNING"}
              </p>

              <h2 className="text-4xl font-bold text-white text-center mb-12">Certifications</h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <ScrollReveal key={cert.title}>
                  <div className="theme-panel p-7 h-full">
                    <div className="text-accent text-sm font-semibold mb-3">{cert.year}</div>

                    <h3 className="text-xl font-semibold text-white mb-2">{cert.title}</h3>

                    <p className="text-gray-400">{cert.issuer}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* LANGUAGES */}
        <section className="px-6 py-20">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal>
              <h2 className="text-4xl font-bold text-white text-center mb-12">
                {isFr ? "Langues" : "Languages"}
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                [isFr ? "Arabe" : "Arabic", isFr ? "Langue maternelle" : "Native"],
                ["Amazigh", isFr ? "Langue maternelle" : "Native"],
                [isFr ? "Français" : "French", "C1"],
                [isFr ? "Anglais" : "English", "B2"],
                [isFr ? "Espagnol" : "Spanish", "A1"],
              ].map(([language, level]) => (
                <div key={language} className="theme-panel p-5 text-center">
                  <div className="text-white font-semibold">{language}</div>
                  <div className="text-accent mt-1">{level}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-6 py-24">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="theme-panel p-8 md:p-12 text-center">
                <p className="text-accent font-semibold mb-3">
                  {isFr ? "OPPORTUNITÉS & COLLABORATIONS" : "OPPORTUNITIES & COLLABORATIONS"}
                </p>

                <h2 className="text-4xl font-bold text-white mb-6">{t("contact.title")}</h2>

                <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
                  {t("contact.subtitle")}
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <EmailPopup />
                  <PhonePopup />
                  <AnimatedButton
                    href="https://github.com/NouraAbakri-05"
                    className="border border-accent text-accent px-7 py-3 rounded-lg font-semibold"
                  >
                    GitHub ↗
                  </AnimatedButton>

                  <AnimatedButton
                    href="https://www.linkedin.com/in/noura-abakri-17a952277/"
                    className="border border-accent text-accent px-7 py-3 rounded-lg font-semibold"
                  >
                    LinkedIn ↗
                  </AnimatedButton>
                </div>
                <p className="text-gray-500 text-sm mt-8">
                  {isFr
                    ? "Agadir, Maroc · Mobilité Maroc et Europe"
                    : "Agadir, Morocco · Open to opportunities in Morocco and Europe"}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <Footer locale={locale} />
      </div>
    </PageTransition>
  );
}
