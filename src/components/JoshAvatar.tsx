import Image from "next/image";

type props = {
  isLarge?: boolean;
};

const JoshAvatar: React.FC<props> = ({ isLarge }) => {
  let imageSize = 40;
  let divClass = "w-10 h-10 border-2";

  if (isLarge) {
    imageSize = 192;
    divClass = "w-28 h-28 md:w-48 md:h-48 border-4 md:border-[5px]";
  }

  return (
    <div className={`${divClass} rounded-full overflow-hidden border-cream`}>
      <Image
        src="/images/joshevensen.jpeg"
        alt="Josh Evensen"
        width={imageSize}
        height={imageSize}
        className="w-full h-full object-cover"
        priority={isLarge}
      />
    </div>
  );
};

export default JoshAvatar;
