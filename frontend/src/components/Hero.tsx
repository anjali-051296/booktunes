
import heroIllustration from "../assets/hero-illustration.png";
import { TrendingUp } from "lucide-react";
import SearchBar from "./SearchBar";

function Hero() {
  return (
    <section
      className="flex w-full items-center justify-between gap-[clamp(16px,3vw,40px)] px-[clamp(20px,5vw,80px)] py-[clamp(24px,3vw,48px)] max-[760px]:flex-col max-[760px]:items-stretch"
    >
      {/* Hero content */}
      <div className="flex min-w-0 flex-1 flex-col gap-[clamp(12px,1.5vw,20px)]">

        {/* Heading */}
        <div>
          <h1 className="m-0 font-[Georgia,serif] text-[clamp(1.8rem,3.5vw,3.5rem)] leading-[1.12] font-bold text-[#f5f0e8]">
            Discover books
            <br />
            with the <span className="text-[#e87532]">perfect tunes</span>
          </h1>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <p className="m-0 text-[clamp(0.875rem,1.1vw,1.125rem)] leading-[1.5] text-[#f5f0e8]">
            Browse, search, and track your reading journey.
          </p>

          <p className="m-0 text-[clamp(0.875rem,1.1vw,1.125rem)] leading-[1.5] text-[#f5f0e8]">
            Find your next favourite book and the music to go with it.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-[500px]">
          <SearchBar />
        </div>

        {/* Trending genres */}
        <div className="flex flex-wrap items-center gap-3">

          <TrendingUp
            className="shrink-0 text-[#e87532]"
            size={20}
          />

          <span className="whitespace-nowrap text-[0.9rem] font-semibold text-[#f5f0e8]">
            Trending:
          </span>

          {["Fantasy", "Romance", "Mystery", "Sci-Fi", "Non-Fiction"].map(
            (genre) => (
              <span
                key={genre}
                className="whitespace-nowrap rounded-full bg-[#292538] px-[14px] py-[7px] text-[0.85rem] text-[#f5f0e8]"
              >
                {genre}
              </span>
            )
          )}
        </div>
      </div>

      {/* Hero illustration */}
      <div className="flex min-w-0 flex-1 items-center justify-end max-[760px]:justify-center">
        <img
          src={heroIllustration}
          alt="BookTunes hero illustration"
          className="block h-auto w-full max-w-[650px] object-contain max-[760px]:max-w-[480px]"
        />
      </div>
    </section>
  );
}

export default Hero;
