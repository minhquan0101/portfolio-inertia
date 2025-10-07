import React from "react"
import ThemeProvider, { useTheme } from "./components/ThemeProvider.jsx"


const NAME = "Minh Quân"
const TAGLINE = "Học sinh"

const skills = ["React", "JavaScript", "HTML", "CSS"]

const projects = [
  { title: "Người xem", img: "https://picsum.photos/seed/p1/1200/800", desc: "Ứng dụng xem demo.", link: "https://github.com/yourname/ecg-viewer" },
  { title: "phòng khám", img: "https://picsum.photos/seed/p2/1200/800", desc: "Nhắc lịch .", link: "https://github.com/yourname/clinic-reminder" },
  { title: "Portfolio", img: "https://picsum.photos/seed/p3/1200/800", desc: "Trang portfolio này.", link: "https://github.com/yourname/portfolio-react" },
]

function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-200
                 bg-white/70 dark:bg-zinc-900/70 dark:border-zinc-800 backdrop-blur
                 hover:shadow-sm transition"
      aria-label="Đổi theme"
    >
      {theme === "light" ? " Dark" : " Light"}
    </button>
  )
}

const SkillPill = ({ name }) => (
  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm
                   bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
    {name}
  </span>
)

const ProjectCard = ({ p }) => (
  <a
    href={p.link}
    target="_blank"
    rel="noreferrer"
    className="group overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800
               bg-white dark:bg-zinc-900 hover:-translate-y-1 hover:shadow-xl transition-all"
  >
    <div className="aspect-[16/10] overflow-hidden">
      <img
        src={p.img}
        alt={p.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="p-4">
      <h3 className="font-semibold">{p.title}</h3>
      <p className="text-sm opacity-80 mt-1">{p.desc}</p>
      <div className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Xem dự án →
      </div>
    </div>
  </a>
)

export default function App() {
  return (
    <ThemeProvider>
      <header className="sticky top-0 z-20 backdrop-blur bg-white/70 dark:bg-zinc-950/60
                   border-b border-zinc-200 dark:border-zinc-800">
  <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
    <nav className="flex items-center gap-6 text-sm">
      <a href="#about"    className="no-underline text-zinc-700 dark:text-zinc-300 hover:underline">About</a>
      <a href="#skills"   className="no-underline text-zinc-700 dark:text-zinc-300 hover:underline">Skills</a>
      <a href="#projects" className="no-underline text-zinc-700 dark:text-zinc-300 hover:underline">Projects</a>
      <a href="#contact"  className="no-underline text-zinc-700 dark:text-zinc-300 hover:underline">Contact</a>
    </nav>
          <ThemeSwitch />
        </div>
      </header>

      
      <section className="relative h-[46vh] sm:h-[52vh]">
        <img src="https://picsum.photos/seed/hero/1600/900" alt=""
             className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-transparent" />
      </section>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-16">
        
        <section id="about" className="scroll-mt-24">
          <div className="flex items-center gap-6 mb-4">
            <img
              src="https://i.pravatar.cc/160?img=3"
              alt="avatar"
              className="w-24 h-24 rounded-full ring-2 ring-white dark:ring-zinc-900 shadow-md"
            />
            <div className="min-w-0">
              <h1 className="text-3xl font-bold leading-tight">{NAME}</h1>
              <p className="opacity-80">{TAGLINE}</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-3">About me</h2>
          <p className="opacity-80 leading-7">
            Mình là <strong>{NAME}</strong>, một {TAGLINE.toLowerCase()} yêu công nghệ. Mình đang học
            React/JS để tự làm các trang web.
            Mục tiêu là sản phẩm gọn nhẹ, dễ dùng và dễ bảo trì.
          </p>
        </section>

        
        <section id="skills" className="scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Skills</h2>
          <p className="opacity-80 leading-7">
            {skills.join(" ; ")}
          </p>
          </section>

        
        <section id="projects" className="scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Projects</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => <ProjectCard key={p.title} p={p} />)}
          </div>
        </section>

        {/* Contact – lưu LocalStorage */}
        <section id="contact" className="scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <form
            onSubmit={e => {
              e.preventDefault()
              const data = Object.fromEntries(new FormData(e.currentTarget))
              const items = JSON.parse(localStorage.getItem("contacts") || "[]")
              items.push({ ...data, createdAt: new Date().toISOString() })
              localStorage.setItem("contacts", JSON.stringify(items))
              e.currentTarget.reset()
              alert("Đã lưu vào LocalStorage ")
            }}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800
                       rounded-2xl p-5 max-w-xl"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              <input name="name" placeholder="Tên"
                     className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-950 outline-none" required />
              <input type="email" name="email" placeholder="Email"
                     className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-950 outline-none" required />
            </div>
            <textarea name="message" rows="4" placeholder="Lời nhắn"
                      className="mt-3 w-full p-3 rounded-xl bg-zinc-100 dark:bg-zinc-950 outline-none" required />
            <button
              className="mt-3 px-4 py-2 rounded-xl bg-zinc-900 text-white
                         dark:bg-zinc-100 dark:text-zinc-900"
            >
              Lưu
            </button>
          </form>
        </section>
      </main>

      <footer className="py-10 text-center opacity-70">
        © {new Date().getFullYear()} {NAME}
      </footer>
    </ThemeProvider>
  )
}
