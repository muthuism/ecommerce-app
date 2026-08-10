import Button from "../common/Button";

const HeroSection = () => {
  return (
    <section
      className="
  hero-banner
  py-8
  "
    >
      {/* Background Glow */}
      <div
        className="
        absolute
        top-0
        right-0
        h-72
        w-72
        rounded-full
        bg-purple-500/20
        blur-3xl
        "
      />

      <div
        className="
        container-wrapper
        flex
        items-center
        justify-between
        gap-8
        "
      >
        {/* Left Side */}
        <div>
          <p
            className="
            mb-2
            text-xs
            uppercase
            tracking-[4px]
            text-gray-300
            "
          >
            Welcome To WindCart
          </p>

          <h1
            className="
            text-4xl
            font-bold
            leading-tight
            md:text-5xl
            "
          >
            Shop Smarter.
            <br />
            Shop Faster.
          </h1>

          <p
            className="
            mt-3
            max-w-xl
            text-gray-300
            "
          >
            Discover premium products, exclusive deals and a seamless shopping
            experience.
          </p>
        </div>

        {/* Right Side */}
        <div className="flex gap-3">
          <Button>Shop Now</Button>

          <Button variant="secondary">Explore</Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
