"use client";

export default function FluencyForgeProject() {
    return (
        <main className="min-h-screen bg-[#0F1720] text-[#F5EEE6] relative overflow-hidden">

            {/* BACKGROUND */}
            <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-[#355070]/20 blur-3xl rounded-full" />

            <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-[#8C314D]/20 blur-3xl rounded-full" />

            <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] pointer-events-none" />

            {/* HERO */}
            <section className="relative px-5 sm:px-6 lg:px-16 pt-24 pb-32">

                <div className="max-w-6xl mx-auto">

                    {/* BACK BUTTON */}
                    <a
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-[#D9C9BE] hover:text-white transition mb-10"
                    >
                        ← Back to Home
                    </a>

                    {/* LABEL */}
                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Product Case Study
                    </p>

                    {/* TITLE */}
                    <h1 className="text-4xl sm:text-6xl md:text-7xl leading-[1.02] font-semibold max-w-5xl mb-8">

                        FluencyForge — AI-Assisted TOEFL Learning Platform

                    </h1>

                    {/* DESCRIPTION */}
                    <p className="text-[#D9C9BE] text-base sm:text-lg leading-relaxed max-w-3xl mb-16">

                        An AI-assisted TOEFL preparation platform designed around adaptive learning workflows, fluency-based progression, and interactive practice experiences across Reading, Listening, Writing, and Speaking.

                    </p>

                    {/* META */}
                    <div className="grid sm:grid-cols-3 gap-6 mb-20">

                        <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6">

                            <p className="text-[#C57B57] text-sm mb-2">
                                Role
                            </p>

                            <p className="text-lg">
                                Product Engineer & UI/UX Designer
                            </p>

                        </div>

                        <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6">

                            <p className="text-[#C57B57] text-sm mb-2">
                                Tools
                            </p>

                            <p className="text-lg">
                                Figma, HTML, CSS, JavaScript
                            </p>

                        </div>

                        <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6">

                            <p className="text-[#C57B57] text-sm mb-2">
                                Focus
                            </p>

                            <p className="text-lg">
                                Educational Technology & Adaptive Learning
                            </p>

                        </div>

                    </div>

                    {/* HERO IMAGE */}
                    <div className="rounded-[3rem] overflow-hidden shadow-[0_20px_100px_rgba(0,0,0,0.45)]">

                        <img
                            src="/images/fluencyforge-home.webp"
                            alt="FluencyForge Homepage"
                            className="w-full h-full object-contain bg-[#070B17]"
                        />

                    </div>

                </div>

            </section>

            {/* CONCEPT */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-24">

                <div className="max-w-5xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Concept
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-10">

                        Creating a more personalized and progression-based TOEFL learning experience.

                    </h2>

                    <div className="space-y-8 text-[#D9C9BE] text-base sm:text-lg leading-relaxed">

                        <p>

                            FluencyForge was created as an AI-assisted TOEFL preparation platform designed to make language learning feel more structured, personalized, and interactive.

                        </p>

                        <p>

                            Instead of relying on static practice workflows, the platform introduces a fluency-based progression system where users first complete a short TOEFL-style placement assessment before being assigned to learning levels such as Beginner, Intermediate, or Advanced.

                        </p>

                        <p>

                            The goal was to create a platform that combines educational structure, adaptive learning concepts, and modern product design into a more engaging digital learning experience.

                        </p>

                    </div>

                </div>

            </section>

            {/* LEARNING WORKFLOW */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Learning Workflow
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        Structuring progression-based learning flows across multiple TOEFL practice experiences.

                    </h2>

                    <div className="rounded-[3rem] overflow-hidden shadow-[0_20px_100px_rgba(0,0,0,0.45)]">

                        <img
                            src="/images/fluencyforge-cards.webp"
                            alt="FluencyForge Cards"
                            className="w-full h-full object-cover"
                        />

                    </div>

                </div>

            </section>

            {/* FEATURE MODULES */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Feature Modules
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        Structuring interactive TOEFL preparation experiences across multiple learning modules.

                    </h2>

                    <div className="grid lg:grid-cols-3 gap-8">

                        {/* SPEAKING */}
                        <div className="rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

                            <div className="h-[260px] overflow-hidden">

                                <img
                                    src="/images/speaking-module.webp"
                                    alt="Speaking Module"
                                    className="w-full h-full object-contain bg-[#FFFFFF]"
                                />

                            </div>

                            <div className="p-8">

                                <h3 className="text-2xl font-semibold mb-4">
                                    Speaking Module
                                </h3>

                                <p className="text-[#D9C9BE] leading-relaxed">

                                    Speaking practice workflows designed around interactive prompts, timed responses, and conversational learning experiences.

                                </p>

                            </div>

                        </div>

                        {/* READING */}
                        <div className="rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

                            <div className="h-[260px] overflow-hidden">

                                <img
                                    src="/images/reading-level.webp"
                                    alt="Reading Level"
                                    className="w-full h-full object-cover"
                                />

                            </div>

                            <div className="p-8">

                                <h3 className="text-2xl font-semibold mb-4">
                                    Reading Levels
                                </h3>

                                <p className="text-[#D9C9BE] leading-relaxed">

                                    Placement-based reading progression designed to adapt practice access according to user fluency level and performance.

                                </p>

                            </div>

                        </div>

                        {/* WRITING */}
                        <div className="rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

                            <div className="h-[260px] overflow-hidden">

                                <img
                                    src="/images/writing-rules.webp"
                                    alt="Writing Rules"
                                    className="w-full h-full object-cover"
                                />

                            </div>

                            <div className="p-8">

                                <h3 className="text-2xl font-semibold mb-4">
                                    Writing Systems
                                </h3>

                                <p className="text-[#D9C9BE] leading-relaxed">

                                    Structured writing interfaces focused on readability, timed practice environments, and guided response organization.

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* IMPLEMENTED FEATURES */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Implemented Features
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        Combining educational workflows, interaction systems, and adaptive learning concepts.

                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">

                        {[
                            "User authentication flow with Login and Sign Up",
                            "Mini TOEFL-style placement assessment",
                            "Dynamic fluency-level assignment system",
                            "Reading, Listening, Writing, and Speaking modules",
                            "Audio-based listening practice",
                            "Timer-based test environments",
                            "Personalized practice access by user level",
                            "LocalStorage-based progress persistence",
                        ].map((feature) => (

                            <div
                                key={feature}
                                className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6"
                            >

                                <p className="text-[#F5EEE6] leading-relaxed">
                                    {feature}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* DESIGN SYSTEM */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Design System
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        Building consistency through typography, spacing, and educational interaction systems.

                    </h2>

                    <div className="grid lg:grid-cols-2 gap-10 items-center">

                        <div className="rounded-[3rem] overflow-hidden">

                            <img
                                src="/images/typography-study.webp"
                                alt="Typography Study"
                                className="w-full h-full object-cover"
                            />

                        </div>

                        <div className="space-y-8 text-[#D9C9BE] text-base sm:text-lg leading-relaxed">

                            <p>

                                The interface system focused heavily on readability, structured navigation, and educational clarity across multiple learning modules.

                            </p>

                            <p>

                                Typography, spacing, and interaction hierarchy were designed to support long-form engagement without making the platform feel visually overwhelming.

                            </p>

                            <p>

                                The overall product direction aimed to balance modern UI aesthetics with functional learning workflows and scalable educational architecture.

                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* REFLECTION */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32 pb-40">

                <div className="max-w-5xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Reflection
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-10">

                        Building educational products requires balancing interaction, structure, and scalability.

                    </h2>

                    <div className="space-y-8 text-[#D9C9BE] text-base sm:text-lg leading-relaxed">

                        <p>

                            FluencyForge was one of my first large-scale product-oriented technical projects and significantly improved my understanding of how real digital platforms are structured and built.

                        </p>

                        <p>

                            One of the biggest lessons I learned was that building a product involves much more than interface design alone. It requires thinking through user flow, progression logic, scalability, interaction systems, and how different parts of a platform communicate together.

                        </p>

                        <p>

                            The project also helped me better understand the relationship between educational technology, frontend systems, product thinking, and adaptive learning concepts. It strengthened my interest in building intelligent, user-centered digital experiences that combine technology with meaningful interaction design.

                        </p>

                    </div>

                </div>

            </section>

        </main>
    );
}

