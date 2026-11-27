import AsciiPortrait from "@/components/AsciiPortrait";
import SpaceBackground from "@/components/SpaceBackground";
import RiseReveal from "@/components/RiseReveal";
import AutoFillText from "@/components/AutoFillText";
import AboutGalleryCorridor from "@/components/AboutGalleryCorridor";

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip">
      <main className="relative min-h-[calc(100vh-73px)] overflow-hidden">
        <SpaceBackground />

        {/* Subtle cinematic starlight glow */}
        <div className="pointer-events-none fixed -top-32 left-1/4 z-0 h-96 w-96 rounded-full bg-[#E8B4B8]/10 blur-[120px]" />
        <div className="pointer-events-none fixed top-40 right-1/5 z-0 h-96 w-96 rounded-full bg-[#A8C7FA]/10 blur-[130px]" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-12">
          <section className="space-y-5 lg:col-span-5">
            <RiseReveal delayMs={0} durationMs={1000} yOffset={36} masked>
              <h1 className="font-serif text-5xl font-semibold tracking-tight text-[#FBF5FF] sm:text-6xl">
                Sinchan Suvarna
              </h1>
            </RiseReveal>

            <AutoFillText
              as="p"
              text="I teach AI new tricks and make websites do backflips."
              delayMs={250}
              wordStepMs={90}
              softEdgeWords={3}
              className="text-lg leading-relaxed"
            />
          </section>

          <section className="lg:col-span-7">
            <RiseReveal delayMs={220} durationMs={1200} yOffset={24} masked={false}>
              <AsciiPortrait />
            </RiseReveal>
          </section>
        </div>
      </main>

      {/* About corridor appears right after scrolling past the hero */}
      <AboutGalleryCorridor />
    </div>
  );
}