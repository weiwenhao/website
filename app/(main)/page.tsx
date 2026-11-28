import { Benchmarks } from "@/components/features/home/bench";
import { Hero } from "@/components/features/home/hero";
import {
  Features,
  Pillars,
  ProjectList,
  SectionHead,
  Sponsors,
  UseCases,
} from "@/components/features/home/sections";

export default function Home() {
  return (
    <div className="overflow-x-clip bg-[#FAFAF8] text-[#252524]">
      <Hero />

      {/* 01 pillars: red band seamlessly continues Hero's right red panel into the dark benchmarks band */}
      <section className="bg-[#D93A36] py-20 text-[#FAFAF8] lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="01" title="Why Nax?" tone="red" />
          <div className="mt-14">
            <Pillars />
          </div>
        </div>
      </section>

      {/* 02 benchmarks: the single high-contrast deep ink band */}
      <section className="bg-[#0E0E10] py-20 text-[#FAFAF8] lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead
            index="02"
            title="Benchmarks"
            lead="Compared with Go, Rust and Node.js in the same environment. Nax is marked in red, and every value axis starts at zero."
            tone="ink"
          />
          <div className="mt-14">
            <Benchmarks />
          </div>
        </div>
      </section>

      {/* 03 features: borderless paper Bento resting on paper-2 */}
      <section className="bg-[#F0F0EE] py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="03" title="Features" />
          <div className="mt-14">
            <Features />
          </div>
        </div>
      </section>

      {/* 04 use cases + Swiss ledger project index */}
      <section className="bg-[#FAFAF8] py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="04" title="Perfect For" />
          <div className="mt-14">
            <UseCases />
          </div>
          <div className="mt-20">
            <ProjectList />
          </div>
        </div>
      </section>

      {/* 05 sponsors on paper-2 */}
      <section className="bg-[#F0F0EE] py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="05" title="Sponsors" />
          <div className="mt-12">
            <Sponsors />
          </div>
        </div>
      </section>
    </div>
  );
}
