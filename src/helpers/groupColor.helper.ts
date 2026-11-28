export type GroupColor = "orange" | "yellow" | "green" | "blue";

// Full class names so Tailwind's content scan can find them.
export const groupColorClasses: Record<
  GroupColor,
  { solid: string; hover: string }
> = {
  orange: { solid: "bg-orange text-white", hover: "hover:bg-orange-dark" },
  yellow: { solid: "bg-yellow text-brown", hover: "hover:bg-yellow-dark" },
  green: { solid: "bg-green text-white", hover: "hover:bg-green-dark" },
  blue: { solid: "bg-blue text-white", hover: "hover:bg-blue-dark" },
};
