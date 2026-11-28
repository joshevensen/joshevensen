import PageHero from "@/layout/PageHero";
import PageSection from "@/layout/PageSection";
import ProjectItem from "@/components/ProjectItem";
import Head from "next/head";
import ContactForm from "@/components/ContactForm";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

const SocialLink: React.FC<{
  href: string;
  label: string;
  children: React.ReactNode;
}> = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className="flex items-center justify-center w-11 h-11 rounded-full border-2 border-cream text-cream hover:bg-yellow hover:border-yellow hover:text-brown focus-visible:bg-yellow focus-visible:border-yellow focus-visible:text-brown focus-visible:outline-none"
  >
    {children}
  </a>
);

const HomePage: React.FC = () => {
  return (
    <>
      <Head>
        <title>Josh Evensen | Software Builder</title>
      </Head>

      <PageHero
        heading="Software engineer, founder, and huge geek"
        includeAvatar={true}
        actions={
          <>
            <SocialLink href="https://github.com/joshevensen" label="GitHub">
              <IconBrandGithub className="w-6 h-6" />
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/josh-evensen/"
              label="LinkedIn"
            >
              <IconBrandLinkedin className="w-6 h-6" />
            </SocialLink>
          </>
        }
      >
        Hello World, my name is Josh Evensen. I&apos;ve been building for the
        web since 2013, and these days most of what I build is for the fiber
        community.
      </PageHero>

      <PageSection tab="What I'm building" color="orange">
        <div className="grid gap-x-9 gap-y-12 lg:grid-cols-2">
          <ProjectItem
            name="Fibermade"
            icon="/images/projects/fibermade/fibermade-icon.png"
            label="Commerce for Hand Dyers"
            color="orange"
            links={[{ label: "Website", href: "https://fibermade.app" }]}
          >
            <p>
              A commerce platform built around how hand dyers actually work:
              small-batch inventory, wholesale with yarn shops, and show sales,
              all in one place. Each dyer gets their own storefront, plus tools
              for colorways, bases, dye formulas, subscriptions, and gift
              cards. It&apos;s in pre-launch now.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Bad Frog Yarn Co"
            icon="/images/projects/bad-frog-yarn-co/bad-frog-yarn-co-icon.png"
            label="Hand Dyed Yarn Store"
            color="orange"
            links={[{ label: "Website", href: "https://badfrogyarnco.com" }]}
          >
            <p>
              My wife Kristen&apos;s hand-dyed yarn business, known for themed
              collections like Dark Romance and Magic Academy. Kristen does the
              dyeing and I handle the design and tech behind the store.
              It&apos;s moving from Shopify to Fibermade and is the shop
              Fibermade is built around.
            </p>
          </ProjectItem>
        </div>
      </PageSection>

      <PageSection tab="Other projects" color="green" isAlt={true}>
        <div className="grid gap-x-9 gap-y-12 lg:grid-cols-3">
          <ProjectItem
            name="PTRN"
            icon="/images/projects/ptrn/ptrn-icon.png"
            label="Open Pattern File Format"
            color="green"
            isCompact={true}
            links={[
              { label: "Website", href: "https://ptrnformat.org" },
              { label: "Repo", href: "https://github.com/ptrnformat" },
            ]}
          >
            <p>
              An open, community-owned file format for crochet and knitting
              patterns, with cross-stitch and embroidery planned. A designer
              publishes one file and any app or shop that supports PTRN can
              open it. I&apos;m the founding editor of the PTRN Working Group,
              and the spec is a draft open for review.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Mythic Fox Games"
            icon="/images/projects/mythic-fox-games/mythic-fox-games-icon.png"
            label="Trading Card Store"
            color="green"
            isCompact={true}
            links={[
              { label: "Website", href: "https://mythicfoxgames.com" },
              { label: "Repo", href: "https://github.com/joshevensen/mythicfox" },
            ]}
          >
            <p>
              My TCGPlayer shop selling Magic: The Gathering, Lorcana, and Flesh
              and Blood cards. Behind it is an admin tool I built for importing
              orders, repricing listings, tracking inventory, and printing
              custom packing slips.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Novelize"
            icon="/images/projects/novelize/novelize-icon.png"
            label="Novel Writing Software"
            color="green"
            isCompact={true}
            links={[{ label: "Website", href: "https://getnovelize.com" }]}
          >
            <p>
              A writing app for novelists and fanfiction writers, with chapters
              and scenes alongside notebooks for characters and locations. Live
              since 2016, it&apos;s my longest-running SaaS product.
            </p>
          </ProjectItem>
        </div>
      </PageSection>

      <PageSection tab="Side projects" color="blue">
        <div className="grid gap-x-9 gap-y-12 lg:grid-cols-2">
          <ProjectItem
            name="Donna"
            label="Personal AI"
            color="blue"
            isCompact={true}
            links={[
              { label: "Repo", href: "https://github.com/joshevensen/donna" },
            ]}
          >
            <p>
              A self-hosted personal AI built for exactly one user: me. She
              remembers everything I tell her, keeps track of my projects, and
              holds me to what I say I&apos;ll do. She starts as a web chat for
              my code projects, with native Apple apps planned later.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Hexbyte"
            label="Claude Code Plugins"
            color="blue"
            isCompact={true}
            links={[
              { label: "Repo", href: "https://github.com/joshevensen/hexbyte" },
            ]}
          >
            <p>
              My library of Claude Code plugins. Orc takes an idea from a short
              interview all the way to merged code, util handles chores like
              Dependabot updates, and ink runs an editorial workflow for
              long-form blog posts.
            </p>
          </ProjectItem>
        </div>
      </PageSection>

      <PageSection isAlt={true}>
        <div className="max-w-xl mx-auto lg:max-w-none lg:flex lg:justify-between">
          <div className="lg:w-[30rem] mb-8 lg:mb-0 lg:mr-12 prose prose-xl">
            <h3>Josh Evensen...</h3>

            <p>
              I started my career in February 2013 as a frontend developer,
              turning designs into websites.
            </p>

            <p>
              Since then I&apos;ve moved into building whole products, from my
              first SaaS, Novelize, to Fibermade today. This site is where I
              keep track of what I&apos;m working on.
            </p>
          </div>

          <ContactForm />
        </div>
      </PageSection>
    </>
  );
};

export default HomePage;
