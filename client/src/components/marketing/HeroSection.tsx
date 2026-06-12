import RevealWrapper from '@/components/animations/RevealWrapper';
import HeroDiagram from '@/components/diagrams/HeroDiagram';
import Button from '@/components/shared/Button';
import SectionLabel from '@/components/shared/SectionLabel';

function PlayIcon() {
  return (
    <span
      aria-hidden="true"
      className="h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-current"
    />
  );
}

function HeroSection() {
  return (
    <section className="flex min-h-screen w-full bg-background px-8 pt-14 lg:px-16 xl:px-24">
      <div className="flex w-full flex-col justify-center py-20 md:w-[52%]">
        <RevealWrapper delay={0}>
          <SectionLabel number="01" text="API MONITORING" />
        </RevealWrapper>

        <div className="font-display text-7xl font-extrabold uppercase leading-[0.7] text-text-primary lg:text-8xl xl:text-9xl">
          <RevealWrapper delay={0.05}>
            <h1>Monitor</h1>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <div className="text-text-secondary">Every API</div>
          </RevealWrapper>
          <RevealWrapper delay={0.15}>
            <div>
              Call<span className="text-accent">.</span>
            </div>
          </RevealWrapper>
        </div>

        <RevealWrapper delay={0.2}>
          <p className="mt-6 max-w-[340px] font-sans text-sm leading-relaxed text-text-muted">
            Track, process, analyze, and understand every API request across your infrastructure
            with complete visibility.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={0.25}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary">Request Access</Button>
            <Button variant="outline" icon={<PlayIcon />}>
              Live Demo
            </Button>
          </div>
        </RevealWrapper>
      </div>

      <div className="hidden w-[48%] items-center justify-end md:flex">
        <RevealWrapper delay={0.3} direction="left" className="w-full max-w-[480px]">
          <HeroDiagram />
        </RevealWrapper>
      </div>
    </section>
  );
}

export default HeroSection;
