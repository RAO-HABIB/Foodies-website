import React from "react";
import Container from "@/components/ui/Container";

export default function AboutHero() {
  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[750px] w-full overflow-hidden flex items-center justify-center bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO3R-SG7FZ1MknppwAjg4g2Mnr2gOxT1E17v6TYq9Q-A6csHvGeJdjKzW7c4mQ_k83Q4ngQ-DsECB8lN7305L4cSpkuEGH0xFv0bvih6lVx7FtBGXTVTG7cQVDV0aatJZZzZ6JX7JMQv4Q1wOuUq0RUN_JXdjyPc4VqsFXI_6Yn6rc6xf3fnLo-BLmK8oV8h9EOpzyqGWeAQnqIr88WNhEM1_SS1A3mNkfvkC_ttzMidRt6Bn5qvAUUQ"
          alt="Restaurant interior with chef plating dish"
          className="w-full h-full object-cover animate-kenburns opacity-60"
        />
        <div className="absolute inset-0 bg-primary/40" />
      </div>

      {/* Hero Content */}
      <Container className="relative z-10 text-center max-w-3xl mt-16">
        <span className="font-label-caps text-label-caps text-surface-variant uppercase tracking-[3px] block mb-4">
          Our Heritage
        </span>
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-surface">
          Crafting Moments
          <br />
          Through Culinary Art.
        </h1>
      </Container>
    </section>
  );
}
