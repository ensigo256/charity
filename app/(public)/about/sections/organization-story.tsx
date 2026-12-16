import Image from "next/image";

export function OrganizationStorySection() {
  return (
    <section className="overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div className="relative h-72 sm:h-96 lg:h-[34rem]">
          <Image
            src="/story-img.webp"
            alt="An adult and child walking together toward a bright horizon"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-white via-white/20 to-transparent lg:bg-linear-to-r lg:from-transparent lg:via-white/20 lg:to-white"
          />
        </div>

        <div className="max-w-2xl pb-4 lg:py-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green-700">
            Our Story
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            A home opened in compassion. A future built with hope.
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-gray-600 sm:text-lg">
            <p>
              Ensigo of Love began in Luteete, Uganda, when the Byamukama family
              opened their home to 13 vulnerable children, offering shelter,
              food, and care. What started as a simple act of compassion has
              grown into a life-changing mission restoring hope and transforming
              lives through education and support.
            </p>
            <p>
              Today, children such as Bridget, Angel, Reagan, Stephen, and Susan
              are living proof of this impact—pursuing education and building
              brighter futures.
            </p>
            <p>
              In partnership with To Him Ministries (California, USA) and Seeds
              of Love (Ensigo, Kampala), we support child sponsorship programs
              that provide tuition and basic needs for vulnerable children.
              Inspired by a shared calling to serve, this partnership connects
              global compassion with local impact, ensuring children not only
              survive but thrive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
