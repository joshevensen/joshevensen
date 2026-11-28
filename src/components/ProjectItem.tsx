import { GroupColor, groupColorClasses } from "@/helpers/groupColor.helper";
import Image from "next/image";

type projectLink = {
  label: string;
  href: string;
};

type props = {
  children: any;
  name: string;
  icon?: string;
  label: string;
  links: projectLink[];
  color: GroupColor;
  isCompact?: boolean;
};

const ProjectItem: React.FC<props> = ({
  children,
  name,
  icon,
  label,
  links,
  color,
  isCompact = false,
}) => {
  const colorClasses = groupColorClasses[color];

  return (
    <div className="flex flex-col gap-4 w-full min-w-0">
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

      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${colorClasses.solid} ${colorClasses.hover}`}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="prose">{children}</div>
    </div>
  );
};

export default ProjectItem;
