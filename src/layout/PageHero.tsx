import JoshAvatar from "@/components/JoshAvatar";
import RainbowStripe from "./RainbowStripe";

type props = {
  children: any;
  heading: string;
  includeAvatar?: boolean;
  actions?: React.ReactNode;
};

const PageHero: React.FC<props> = ({
  children,
  heading,
  includeAvatar,
  actions,
}) => {
  return (
    <div className="bg-brown">
      <div className="max-w-6xl mx-auto px-6 xl:px-0">
        <section className="flex flex-col md:flex-row-reverse md:items-center md:justify-between gap-8 md:gap-12 py-10 lg:py-16 text-cream">
          {includeAvatar && (
            <div className="shrink-0">
              <JoshAvatar isLarge={true} />
            </div>
          )}

          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold !leading-[1.08] tracking-wide [text-wrap:balance]">
              {heading}
            </h1>

            <p className="mt-5 text-xl !leading-normal">{children}</p>

            {actions && <div className="mt-6 flex gap-3">{actions}</div>}
          </div>
        </section>
      </div>

      <RainbowStripe />
    </div>
  );
};

export default PageHero;
