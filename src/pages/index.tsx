import PageContainer from "@/layout/PageContainer";
import PageHero from "@/layout/PageHero";
import ProjectItem from "@/components/ProjectItem";
import Head from "next/head";
import LibDivider from "@/library/Divider";
import ContactForm from "@/components/ContactForm";
import BadgeLink from "@/components/BadgeLink";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

const GroupHeading: React.FC<{ children: string }> = ({ children }) => (
  <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-text-light max-w-xl mx-auto lg:max-w-none">
    {children}
  </h2>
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
      >
        Hello World, my name is Josh Evensen. I've been building for the web
        since 2013, and these days most of what I build is for the fiber
        community.
      </PageHero>

      <PageContainer>
        <GroupHeading>What I&apos;m building</GroupHeading>

        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-16">
          <ProjectItem
            name="Fibermade"
            icon="/images/projects/fibermade/fibermade-icon.png"
            label="Commerce for Hand Dyers"
            link="fibermade.app"
          >
            <p>
              A commerce platform built around how hand dyers actually work:
              small-batch inventory, wholesale with yarn shops, and show sales,
              all in one place. It&apos;s in pre-launch now.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Bad Frog Yarn Co"
            icon="/images/projects/bad-frog-yarn-co/bad-frog-yarn-co-icon.png"
            label="Hand Dyed Yarn Store"
            link="badfrogyarnco.com"
          >
            <p>
              My wife Kristen&apos;s hand-dyed yarn business. I handle the
              design and tech, and it&apos;s the first shop moving onto
              Fibermade.
            </p>
          </ProjectItem>
        </div>

        <LibDivider />

        <GroupHeading>Other projects</GroupHeading>

        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-16">
          <ProjectItem
            name="PTRN"
            icon="/images/projects/ptrn/ptrn-icon.png"
            label="Open Pattern File Format"
            link="ptrnformat.org"
            isCompact={true}
          >
            <p>
              An open, community-owned file format for crochet and knitting
              patterns. I&apos;m the founding editor of the PTRN Working Group.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Mythic Fox Games"
            icon="/images/projects/mythic-fox-games/mythic-fox-games-icon.png"
            label="Trading Card Store"
            link="mythicfoxgames.com"
            isCompact={true}
          >
            <p>
              My TCGPlayer shop for Magic: The Gathering, Lorcana, and Flesh and
              Blood, run on a tool I built for inventory, pricing, and packing
              slips.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Novelize"
            icon="/images/projects/novelize/novelize-icon.png"
            label="Novel Writing Software"
            link="getnovelize.com"
            isCompact={true}
          >
            <p>
              A focused writing app for novelists and fanfiction writers. Live
              since 2016, it&apos;s my longest-running SaaS product.
            </p>
          </ProjectItem>
        </div>

        <LibDivider />

        <GroupHeading>Side projects</GroupHeading>

        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-16">
          <ProjectItem
            name="Donna"
            label="Personal AI"
            link="github.com/joshevensen/donna"
            isCompact={true}
          >
            <p>
              A self-hosted AI built for one user: me. It remembers everything
              and holds me to what I say I&apos;ll do.
            </p>
          </ProjectItem>

          <ProjectItem
            name="Hexbyte"
            label="Claude Code Plugins"
            link="github.com/joshevensen/hexbyte"
            isCompact={true}
          >
            <p>
              My library of Claude Code plugins, including orc, which takes an
              idea all the way to merged code.
            </p>
          </ProjectItem>
        </div>

        <LibDivider />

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

            <p>
              I&apos;m an introvert and not much into social media. However,
              there are a few places you can find me online:
            </p>

            <div className="flex space-x-6">
              <BadgeLink
                href="https://github.com/joshevensen"
                icon={<IconBrandGithub className="h-4 w-4 mr-1" />}
              >
                Github
              </BadgeLink>

              <BadgeLink
                href="https://www.linkedin.com/in/josh-evensen/"
                icon={<IconBrandLinkedin className="h-4 w-4 mr-1" />}
              >
                LinkedIn
              </BadgeLink>
            </div>
          </div>

          <ContactForm />
        </div>
      </PageContainer>
    </>
  );
};

export default HomePage;
