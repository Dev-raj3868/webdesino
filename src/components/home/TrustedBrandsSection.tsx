const TrustedBrandsSection = () => {
  return (
    <section className="py-12 md:py-16 bg-primary">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 md:mb-12 text-primary-foreground animate-fade-in">
          Trusted by Leading Brands
        </h2>
        <div className="flex overflow-hidden">
          <div className="flex animate-scroll gap-8 md:gap-12 items-center">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white/20 backdrop-blur-sm px-6 md:px-12 py-4 md:py-6 rounded-lg min-w-[120px] md:min-w-[180px] flex items-center justify-center hover:bg-white/30 transition-all hover:scale-105"
              >
                <span className="text-primary-foreground font-bold text-lg md:text-xl whitespace-nowrap">
                  Brand {i + 1}
                </span>
              </div>
            ))}
            {[...Array(8)].map((_, i) => (
              <div
                key={`duplicate-${i}`}
                className="bg-white/20 backdrop-blur-sm px-6 md:px-12 py-4 md:py-6 rounded-lg min-w-[120px] md:min-w-[180px] flex items-center justify-center hover:bg-white/30 transition-all hover:scale-105"
              >
                <span className="text-primary-foreground font-bold text-lg md:text-xl whitespace-nowrap">
                  Brand {i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBrandsSection;
