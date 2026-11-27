import AsciiPortrait from "@/components/AsciiPortrait";
import SpaceBackground from "@/components/SpaceBackground";

export default function HomePage() {
  return (
    <main className="relative min-h-[calc(100vh-73px)] overflow-hidden">
      <SpaceBackground />

      {/* Subtle cinematic starlight glow */}
      <div className="pointer-events-none fixed -top-32 left-1/4 z-0 h-96 w-96 rounded-full bg-[#E8B4B8]/10 blur-[120px]" />
      <div className="pointer-events-none fixed top-40 right-1/5 z-0 h-96 w-96 rounded-full bg-[#A8C7FA]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-12">
        <section className="space-y-5 lg:col-span-5">
          <h1 className="font-serif text-5xl font-semibold tracking-tight text-[#FBF5FF] sm:text-6xl">
            Sinchan Suvarna
          </h1>
          <p className="text-lg leading-relaxed text-[#FBF5FF]/85">
            I teach AI new tricks and make websites do backflips.
          </p>
        </section>

        <section className="lg:col-span-7">
          <AsciiPortrait />
        </section>
      </div>
    </main>
  );
}