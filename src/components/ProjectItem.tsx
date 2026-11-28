import Image from "next/image";
import BadgeLink from "./BadgeLink";

type props = {
  children: any;
  name: string;
  icon?: string;
  label: string;
  link: string;
  isCompact?: boolean;
};

const ProjectItem: React.FC<props> = ({
  children,
  name,
  icon,
  label,
  link,
  isCompact = false,
}) => {
  return (
    <div className="flex flex-col max-w-xl mx-auto w-full">
      <div className="flex items-center">
        {icon && (
          <div className={`${isCompact ? "w-10 h-10" : "w-12 h-12"} mr-4`}>
            <Image src={icon} alt={`${name} icon`} width={64} height={64} />
          </div>
        )}

        <div>
          <p
            className={`mb-1 font-bold leading-none tracking-wide ${
              isCompact ? "text-2xl" : "text-3xl"
            }`}
          >
            {name}
          </p>
          <p className="text-text-light leading-none">{label}</p>
        </div>
      </div>

      <div className="prose">
        <div>{children}</div>
      </div>

      <div className="mt-auto">
        <BadgeLink href={`https://${link}`}>{link}</BadgeLink>
      </div>
    </div>
  );
};

export default ProjectItem;
