import { MainPageHeader } from "../../components/general/MainPageHeader";
import { PageStack } from "../../components/info/PageStack";
import { InfoCard } from "../../components/info/InfoCard";

const aboutParagraphs = [
  "The Government Registration System (GRS) is a Lebanese Republic's official system, where an official admin (and upon official request) can:",
  "Register eligible, authentic citizens in the system.",
  "Enroll them as voters and/or candidates.",
  "Update their data.",
  "Provide them with the token required to participate in official elections and polls.",
  "Generate new tokens for critical situations such as loss, theft, or exposure.",
  "Search and delete records.",
];

export const AboutPage = () => {
  return (
    <PageStack maxWidth="2xl">
      <MainPageHeader
        title="About the Government Registration System"
        subtitle="Registration Platform for Official Elections and Polls Systems"
      />

      <InfoCard
        title="Government Registration System"
        subtitle="Overview"
        paragraphs={aboutParagraphs}
      />
    </PageStack>
  );
};
