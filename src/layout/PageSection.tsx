import { GroupColor, groupColorClasses } from "@/helpers/groupColor.helper";

type props = {
  children: any;
  tab?: string;
  color?: GroupColor;
  isAlt?: boolean;
};

const PageSection: React.FC<props> = ({
  children,
  tab,
  color = "orange",
  isAlt = false,
}) => {
  return (
    <section className={isAlt ? "bg-background-alt" : "bg-background"}>
      <div
        className={`max-w-6xl mx-auto px-6 xl:px-0 pb-14 md:pb-16 text-text ${
          tab ? "" : "pt-14 md:pt-16"
        }`}
      >
        {tab && (
          <h2
            className={`inline-block mb-10 px-4 pt-2.5 pb-2 rounded-b-xl text-xs font-bold uppercase tracking-[0.14em] ${groupColorClasses[color].solid}`}
          >
            {tab}
          </h2>
        )}

        {children}
      </div>
    </section>
  );
};

export default PageSection;
