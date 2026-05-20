export const DATA = {
  name: "Asilbek Abdullayev",
  role: "Frontend Developer",
  tagline: "Men veb-ilovalar yarataman — chiroyli, tez va ishonchli.",

  email: "asilbekabdullayevprogrammer@gmail.com",
  phone: "+998946587666",
  github: "https://github.com/Abdullayev-developer",
  telegram: "https://t.me/Abdullayev_developer_uz",

  about: `Men boshlang'ich bosqichdagi frontend dasturchiman. React, HTML, CSS va JavaScript bilan ishlayman.\nHar kuni yangi narsalar o'rganib, o'z bilimlarimni oshirib boraman.\nKelajakda professional darajadagi dasturchi bo'lish mening asosiy maqsadim.`,

  skills: [
    { name: "React / Next.js", level: 77 },
    { name: "TypeScript", level: 77 },
    { name: "HTML & CSS / Tailwind", level: 77 },
    { name: "Git & GitHub", level: 77 },
    { name: "JavaScript", level: 77 },
    { name: "Figma / UI/UX", level: 77 },
  ],

  experience: [] as { company: string; role: string; period: string; desc: string }[],

  projects: [
    {
      title: "KUGOO Market",
      tech: ["ReactJsx", "Tailwind", "Swagger"],
      desc: "Butun dunyo uchun online market",
      vercel: "https://vercel.com/asilbeks-projects-fbbc622f/kugoo-market",
      github: "https://github.com/Abdullayev-developer/kugoo-market",
      color: "#00d4aa",
    },
    {
      title: "ToDo App",
      tech: ["ReactJsx", "Tailwind", "React-dom"],
      desc: "ToDo project",
      vercel: "https://todoapp-khaki-seven.vercel.app/",
      github: "https://github.com/Abdullayev-developer/todoApp",
      color: "#ff6b35",
    },
    {
      title: "Quiz Game",
      tech: ["ReactJsx", "Bootstrap", "Tailwind"],
      desc: "Ingliz tilini o'rganuvchilar uchun lug'at yodlashni osonlashtirish",
      vercel: "https://quiz-game-cyan-six.vercel.app/",
      github: "https://github.com/Abdullayev-developer/Quiz-game",
      color: "#7c3aed",
    },
    {
      title: "Converter",
      tech: ["Javascript", "Bootstrap", "api.frankfurter.app"],
      desc: "Kunlik valyutalar o'zaro farqi va o'zaro hisob kitob qilishda yordam beradi.",
      vercel: "https://converterv2-ruby.vercel.app/",
      github: "https://github.com/Abdullayev-developer/converter",
      color: "#0ea5e9",
    },
  ],

  education: [
    {
      school: "Ko'p yillik mustaqil o'rganish va izlanish",
      degree: "Har xil dasturlash tillari",
      period: "2019 - hozirgacha",
    },
    {
      school: "Najot Ta'lim",
      degree: "Frontend sertifikatlari",
      period: "2024 — 2025",
    },
  ],
}
