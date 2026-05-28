"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F1720] text-[#F5EEE6] relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-[#8C314D]/30 blur-3xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-[#C57B57]/20 blur-3xl rounded-full" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] pointer-events-none" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 px-5 sm:px-6 lg:px-12 pt-4">

        <div className="rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-4 sm:px-6 py-4 flex items-center justify-between shadow-2xl">

          {/* NAME */}
          <h1 className="text-sm md:text-base tracking-wide font-medium">
            Lakshanya Sathish
          </h1>

          {/* NAV LINKS */}
          {/* NAV LINKS */}
          <div className="hidden md:flex items-center gap-8 text-sm text-[#D9C9BE]">

            <a href="#projects" className="hover:text-white transition">
              Work
            </a>

            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>

            <a href="#about" className="hover:text-white transition">
              About
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-2 sm:gap-3">

            <a
              href="https://www.linkedin.com/in/lakshanya-sathish/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition items-center justify-center text-[10px]"
            >
              in
            </a>
            <a
              href="https://www.behance.net/lakshanyasathish"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition items-center justify-center text-[10px]"
            >
              Be
            </a>

            <a
              href="https://drive.google.com/file/d/1SJDqSVQao3j7OSt4jYnS0_UraE_HC8uo/view?usp=sharings"
              target="_blank"
              className="rounded-full bg-[#8C314D] hover:bg-[#A23E5F] transition px-4 sm:px-5 py-2 text-sm font-medium"
            >
              Resume
            </a>

          </div>

        </div>

      </nav>

      {/* HERO SECTION */}
      <section className="relative px-5 sm:px-6 lg:px-12 pt-32 sm:pt-36 pb-24 sm:pb-28">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div className="relative z-10 space-y-8">

            {/* SMALL LABEL */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-5 py-2 text-sm text-[#D9C9BE]">

              <div className="w-2 h-2 rounded-full bg-[#C57B57]" />

              Computer Science • UI/UX • Frontend

            </div>

            {/* MAIN HEADING */}
            <div className="space-y-6">

              <h1 className="text-4xl sm:text-5xl md:text-7xl leading-[1.02] font-semibold tracking-tight max-w-2xl">

                Designing digital experiences through interaction, visual storytelling, and thoughtful systems.

              </h1>

              <p className="text-[#D9C9BE] text-base sm:text-lg leading-relaxed max-w-xl">

                A Computer Science student building modern interfaces through cinematic visuals, structured interaction design, and frontend development.

              </p>

            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4 pt-2">

              <a
                href="#projects"
                className="rounded-full bg-[#C57B57] hover:scale-[1.03] transition px-6 sm:px-7 py-3 text-[#111827] font-medium shadow-xl"
              >

                View Projects

              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition px-6 sm:px-7 py-3"
              >

                Contact Me

              </a>

            </div>

          </div>

          {/* RIGHT SIDE COLLAGE */}
          <div className="relative h-[620px] xl:h-[700px] hidden lg:block">

            {/* MAIN MAGAZINE CARD */}
            <div className="absolute top-0 right-10 rotate-[-6deg] w-[320px] rounded-[2rem] bg-[#F6ECE3] text-[#1B2430] overflow-hidden shadow-2xl border border-black/5">

              <div className="h-[240px] overflow-hidden">

                <img
                  src="/images/moodboard.webp"
                  alt="Moodboard"
                  className="w-full h-full object-cover"
                />

              </div>

              <div className="p-6 space-y-4">

                <p className="uppercase tracking-[0.25em] text-xs text-[#7C5B4E]">
                  Featured Project
                </p>

                <h2 className="text-2xl leading-tight font-semibold">
                  Swiggy Restaurant Experience Redesign
                </h2>

                <p className="text-sm text-[#5B4A44] leading-relaxed">

                  Improving menu scanning and restaurant discovery with a cleaner visual hierarchy.

                </p>

              </div>

            </div>

            {/* POLAROID CARD 1 */}
            <div className="absolute bottom-28 left-0 rotate-[8deg] bg-[#F8F3EE] p-4 rounded-[1.5rem] shadow-2xl w-[220px] border border-black/5">

              <div className="h-[180px] rounded-xl overflow-hidden">

                <img
                  src="/images/wireframes.webp"
                  alt="Wireframe"
                  className="w-full h-full object-cover"
                />

              </div>

              <p className="mt-4 text-[#3A2E2A] text-sm leading-relaxed">

                Interface systems, typography studies, and interaction layouts.

              </p>

            </div>

            {/* POLAROID CARD 2 */}
            <div className="absolute bottom-0 right-0 rotate-[-4deg] bg-[#F8F3EE] p-4 rounded-[1.5rem] shadow-2xl w-[240px] border border-black/5">

              <div className="h-[160px] rounded-xl overflow-hidden">

                <img
                  src="/images/typography-study.webp"
                  alt="Typography Study"
                  className="w-full h-full object-cover"
                />

              </div>

              <p className="mt-4 text-[#3A2E2A] text-sm leading-relaxed">

                Blending frontend structure with cinematic visual storytelling.

              </p>

            </div>



          </div>

        </div>

      </section>

      {/* FEATURED PROJECTS */}
      <section
        id="projects"
        className="relative px-5 sm:px-6 lg:px-12 py-24 sm:py-28 z-10"
      >

        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">

          <div>

            <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-5">
              Selected Work
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight max-w-2xl">

              Featured Projects & Creative Explorations

            </h2>

          </div>

          <p className="text-[#CDBDB1] max-w-md leading-relaxed text-sm md:text-base">

            A curated collection of UI/UX redesigns, frontend builds, and interface systems focused on clarity, interaction, and visual storytelling.

          </p>

        </div>

        {/* PROJECT GRID */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* PROJECT CARD 1 */}
          <a
            href="/projects/swiggy-redesign"
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition duration-500 shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
          >

            <div className="relative h-[300px] sm:h-[420px] overflow-hidden">

              <img
                src="/images/swiggy-cover.webp"
                alt="Swiggy Project"
                className="absolute inset-0 w-full h-full object-contain bg-[#F6ECE3] group-hover:scale-105 transition duration-700"
              />

            </div>

            <div className="p-8 md:p-10 space-y-5">

              <h3 className="text-2xl sm:text-3xl font-semibold">
                Swiggy Redesign
              </h3>

              <p className="text-[#D9C9BE] leading-relaxed">

                Reimagining restaurant discovery and menu scanning through cleaner hierarchy and interaction flow.

              </p>

            </div>

          </a>

          {/* PROJECT CARD 2 */}
          <a
            href="/projects/fluencyforge"
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition duration-500 shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
          >

            <div className="relative h-[300px] sm:h-[420px] overflow-hidden">

              <img
                src="/images/ff-cover.webp"
                alt="FluencyForge"
                className="absolute inset-0 w-full h-full object-contain bg-[#F6ECE3] group-hover:scale-105 transition duration-700"
              />

            </div>

            <div className="p-8 md:p-10 space-y-5">

              <h3 className="text-2xl sm:text-3xl font-semibold">
                FluencyForge
              </h3>

              <p className="text-[#D9C9BE] leading-relaxed">

                A modern language learning platform focused on immersive interaction and clean interface systems.

              </p>

            </div>

          </a>

        </div>

      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="relative px-5 sm:px-6 lg:px-12 py-24 sm:py-28"
      >

        <div className="mb-16">

          <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-5">
            Expertise & Tools
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mb-8">

            Building immersive digital experiences through UI systems, frontend development, and interaction-focused design.

          </h2>

          <p className="text-[#CDBDB1] text-base sm:text-lg leading-relaxed max-w-2xl">

            Combining visual storytelling, structured interface systems, and modern frontend technologies to create thoughtful and engaging digital products.

          </p>

        </div>

        {/* SKILL GRID */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* UI/UX */}
          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">

            <p className="uppercase tracking-[0.25em] text-xs text-[#C57B57] mb-6">
              UI / UX Design
            </p>

            <div className="flex flex-wrap gap-3">

              {[
                "UI Design",
                "UX Design",
                "Wireframing",
                "Prototyping",
                "Visual Hierarchy",
                "Interaction Design",
                "Responsive Design",
              ].map((skill) => (

                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#F5EEE6]"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

          {/* FRONTEND */}
          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">

            <p className="uppercase tracking-[0.25em] text-xs text-[#C57B57] mb-6">
              Frontend Development
            </p>

            <div className="flex flex-wrap gap-3">

              {[
                "UI Implementation",
                "Responsive Interfaces",
                "Frontend Exploration",
                "Component Customization",
                "Design-to-Code Workflow",
                "Interface Prototyping",
                "Creative Problem Solving",
                "Visual Interaction Systems",
              ].map((skill) => (

                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#F5EEE6]"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

          {/* CREATIVE */}
          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">

            <p className="uppercase tracking-[0.25em] text-xs text-[#C57B57] mb-6">
              Creative & Technical
            </p>

            <div className="flex flex-wrap gap-3">

              {[
                "Figma",
                "Typography",
                "Canva",
                "Editorial Layouts",
                "Visual Storytelling",
                "Interaction Flow",
                "C Programming Basics",
                "Python Basics",
                "Creative Direction",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#F5EEE6]"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="relative px-5 sm:px-6 lg:px-12 py-24 sm:py-32 overflow-hidden"
      >

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div className="relative rounded-[3rem] overflow-hidden h-[400px] sm:h-[600px]">

            <img
              src="/images/about.webp"
              alt="About Me"
              className="w-full h-full object-cover"
            />

          </div>

          <div className="space-y-8 relative z-10">

            <div>

              <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-5">
                About Me
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight">

                Creating interfaces that feel visually immersive yet intentionally structured.

              </h2>

            </div>

            <div className="space-y-6 text-[#D9C9BE] text-base sm:text-lg leading-relaxed">

              <p>
                I’m Lakshanya Sathish, a Computer Science student passionate about building thoughtful digital experiences through UI/UX design and frontend development.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="relative px-5 sm:px-6 lg:px-12 pt-24 sm:pt-32 pb-16 overflow-hidden"
      >

        <div className="relative z-10 rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 sm:p-10 md:p-16 shadow-[0_20px_100px_rgba(0,0,0,0.45)] overflow-hidden">

          <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
            Let’s Connect
          </p>

          <div className="max-w-4xl">

            <h2 className="text-3xl sm:text-5xl md:text-7xl leading-[1.05] font-semibold mb-8">

              Let’s build something meaningful, immersive, and visually unforgettable.

            </h2>

            <p className="text-[#D9C9BE] text-base sm:text-lg leading-relaxed max-w-2xl">

              Open to internships, collaborations, creative opportunities, and projects involving UI/UX and frontend development.

            </p>

          </div>

        </div>

        {/* FOOTER */}
        <footer className="pt-14 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#B8AAA0]">

          <p>
            © 2026 Lakshanya Sathish
          </p>

          <div className="flex items-center gap-6">

            <a
              href="https://www.linkedin.com/in/lakshanya-sathish/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="https://www.behance.net/lakshanyasathish"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Behance
            </a>
            <a
              href="mailto:lakshanyasathish07@gmail.com"
              target="_blank"
              className="hover:text-white transition"
            >
              Email
            </a>

          </div>

        </footer>

      </section>


    </main>
  );
}


