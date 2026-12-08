import { MainPageHeader } from "../../components/general/MainPageHeader";
import { PageStack } from "../../components/info/PageStack";
import { InfoCard } from "../../components/info/InfoCard";

const aboutParagraphs = [
  "NeoVoting allows Lebanese to see polls and elections happening, where:",
  "Verified voters and candidates can log in via their private tokens and participate by nominating/voting.",
  "Public users (unauthenticated) can see elections and polls logs happening.",
  "Admins (official employees) can manage elections and polls across all steps with inside auditing inspection.",
];

export const AboutPage = () => {
  return (
    <PageStack maxWidth="2xl">
      <MainPageHeader
        title="About NeoVoting"
        subtitle="Voting Platform for Official Elections and Polls Systems"
      />

      <InfoCard
        title="NeoVoting"
        subtitle="Overview"
        paragraphs={aboutParagraphs}
      />
    </PageStack>
  );
};
