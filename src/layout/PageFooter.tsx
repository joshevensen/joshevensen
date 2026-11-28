import RainbowStripe from "./RainbowStripe";

const PageFooter: React.FC = () => {
  return (
    <footer className="bg-background">
      <RainbowStripe />

      <p className="py-4 text-center text-sm text-text-light">
        &copy; Josh Evensen. All Rights Reserved.
      </p>
    </footer>
  );
};

export default PageFooter;
