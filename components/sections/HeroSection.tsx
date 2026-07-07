import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { sanityFetch } from "@/sanity/lib/live";
import { defineQuery } from "next-sanity";

const HERO_QUERY = defineQuery(`*[_id == "singleton-profile"][0]{
    firstName,
    lastName,
    headline,
    headlineStaticText,
    headlineAnimatedWords,
    headlineAnimationDuration,
    shortBio,
    email,
    phone,
    location,
    availability,
    socialLinks,
    yearsOfExperience,
    profileImage
  }`);
// you can do for all fields
// const HERO_QUERY = defineQuery(`*[_id == "singleton-profile"][0]{
// ...
//   }`);

async function HeroSection() {
  const { data: profile } = await sanityFetch({ query: HERO_QUERY });
  if (!profile) {
    return null;
  }
  return (
    <section className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect />
      <div className="relative z-10 mt-60 w-full px-4">
        <h1 className="mx-auto max-w-4xl text-center text-2xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100">
          {profile.firstName} {profile.lastName}
        </h1>
        {profile.headline && (
          <p className="mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-500">
            {profile.headline}
          </p>
        )}
      </div>
    </section>
  );
}

export default HeroSection;
