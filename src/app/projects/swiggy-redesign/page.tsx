"use client";

export default function SwiggyProject() {
    return (
        <main className="min-h-screen bg-[#0F1720] text-[#F5EEE6] relative overflow-hidden">

            {/* BACKGROUND */}
            <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-[#8C314D]/20 blur-3xl rounded-full" />

            <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] pointer-events-none" />

            {/* HERO */}
            <section className="relative px-5 sm:px-6 lg:px-16 pt-24 pb-24">

                <div className="max-w-6xl mx-auto">
                    <a
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-[#D9C9BE] hover:text-white transition mb-10"
                    >
                        ← Back to Home
                    </a>

                    {/* LABEL */}
                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        UX Case Study
                    </p>

                    {/* TITLE */}
                    <h1 className="text-4xl sm:text-6xl md:text-7xl leading-[1.02] font-semibold max-w-5xl mb-8">

                        Swiggy Restaurant Experience Redesign

                    </h1>

                    {/* DESCRIPTION */}
                    <p className="text-[#D9C9BE] text-base sm:text-lg leading-relaxed max-w-3xl mb-16">

                        Reimagining restaurant browsing and menu scanning through cleaner visual hierarchy, reduced cognitive overload, and interaction-focused layouts.

                    </p>

                    {/* PROJECT META */}
                    <div className="grid sm:grid-cols-3 gap-6 mb-20">

                        <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6">

                            <p className="text-[#C57B57] text-sm mb-2">
                                Role
                            </p>

                            <p className="text-lg">
                                UI/UX Designer
                            </p>

                        </div>

                        <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6">

                            <p className="text-[#C57B57] text-sm mb-2">
                                Tools
                            </p>

                            <p className="text-lg">
                                Figma
                            </p>

                        </div>

                        <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6">

                            <p className="text-[#C57B57] text-sm mb-2">
                                Focus
                            </p>

                            <p className="text-lg">
                                Mobile UX
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* PROBLEM */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-24">

                <div className="max-w-5xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Problem
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-10">

                        Restaurant browsing felt visually dense and difficult to scan efficiently.

                    </h2>

                    <div className="space-y-8 text-[#D9C9BE] text-base sm:text-lg leading-relaxed">

                        <p>

                            While exploring restaurant pages on Swiggy, I noticed that large amounts of information competed equally for attention. Menu sections, offers, restaurant details, and visual elements lacked a strong hierarchy.

                        </p>

                        <p>

                            This increased cognitive load and made it harder for users to quickly identify important information while browsing menus or deciding what to order.

                        </p>

                        <p>

                            The experience felt visually crowded, especially on mobile devices where space and attention are limited.

                        </p>

                    </div>

                </div>

            </section>

            {/* GOALS */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-24">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Goals
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        Creating a cleaner, faster, and more intuitive browsing experience.

                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">

                        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

                            <h3 className="text-2xl font-semibold mb-4">
                                Improve Scanability
                            </h3>

                            <p className="text-[#D9C9BE] leading-relaxed">

                                Create clearer visual grouping and stronger hierarchy for faster menu exploration.

                            </p>

                        </div>

                        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

                            <h3 className="text-2xl font-semibold mb-4">
                                Reduce Cognitive Load
                            </h3>

                            <p className="text-[#D9C9BE] leading-relaxed">

                                Minimize clutter and help users focus on relevant restaurant information.

                            </p>

                        </div>

                        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

                            <h3 className="text-2xl font-semibold mb-4">
                                Improve Mobile UX
                            </h3>

                            <p className="text-[#D9C9BE] leading-relaxed">

                                Optimize spacing, interaction flow, and readability for smaller screens.

                            </p>

                        </div>

                        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

                            <h3 className="text-2xl font-semibold mb-4">
                                Modernize Visual Design
                            </h3>

                            <p className="text-[#D9C9BE] leading-relaxed">

                                Introduce a more structured and immersive interface aesthetic.

                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* PROCESS */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Process
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        Exploring layout systems, hierarchy, and interaction patterns.

                    </h2>

                    <div className="grid lg:grid-cols-2 gap-10">

                        <div className="rounded-[3rem] overflow-hidden">

                            <img
                                src="/images/wireframes.webp"
                                alt="Wireframes"
                                className="w-full h-full object-cover"
                            />

                        </div>

                        <div className="rounded-[3rem] overflow-hidden">

                            <img
                                src="/images/figma-workspace.webp"
                                alt="Figma Workspace"
                                className="w-full h-full object-cover"
                            />

                        </div>

                    </div>

                </div>

            </section>

            {/* FINAL UI */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Final Interface
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        A more structured and visually focused restaurant experience.

                    </h2>

                    <div className="rounded-[3rem] overflow-hidden shadow-[0_20px_100px_rgba(0,0,0,0.45)]">
                        <div className="grid lg:grid-cols-2 gap-10 mt-10">

                            <div className="rounded-[3rem] overflow-hidden">
                            </div>

                            <div className="rounded-[3rem] overflow-hidden">


                            </div>

                        </div>

                        <img
                            src="/images/swiggy-final.webp"
                            alt="Final UI"
                            className="w-full h-full object-cover"
                        />

                    </div>

                </div>

            </section>
            {/* DESIGN DIRECTION */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-24">

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Design Direction
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-16">

                        Creating a cleaner and more immersive visual language.

                    </h2>

                    <div className="grid lg:grid-cols-2 gap-10 items-center">

                        <div className="rounded-[3rem] overflow-hidden">

                            <img
                                src="/images/design.webp"
                                alt="Typography Study"
                                className="w-full h-full object-cover"
                            />

                        </div>

                        <div className="space-y-8 text-[#D9C9BE] text-base sm:text-lg leading-relaxed">

                            <p>

                                The redesign focused heavily on improving hierarchy, spacing, and readability to reduce visual noise across the interface.

                            </p>

                            <p>

                                Typography and content grouping were used intentionally to guide user attention more naturally through restaurant details and menu exploration.

                            </p>

                            <p>

                                The overall visual direction aimed to balance modern aesthetics with functional clarity for a more immersive browsing experience.

                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* REFLECTION */}
            <section className="relative px-5 sm:px-6 lg:px-16 py-32 pb-32">

                <div className="max-w-5xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-xs text-[#D9C9BE] mb-6">
                        Reflection
                    </p>

                    <h2 className="text-3xl sm:text-5xl font-semibold leading-tight mb-10">

                        Designing for clarity often matters more than adding more features.

                    </h2>

                    <div className="space-y-8 text-[#D9C9BE] text-base sm:text-lg leading-relaxed">

                        <p>

                            This project reinforced how visual hierarchy directly affects usability and decision-making, especially in mobile-first interfaces.

                        </p>

                        <p>

                            I explored how spacing, grouping, typography, and content prioritization can significantly improve scanability without removing important functionality.

                        </p>

                        <p>

                            It also helped me better understand the balance between aesthetic presentation and interaction clarity within product-focused experiences.

                        </p>

                    </div>

                </div>

            </section>

        </main>
    );
}