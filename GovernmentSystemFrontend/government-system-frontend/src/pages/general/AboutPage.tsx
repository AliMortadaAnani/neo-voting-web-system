import { MainPageHeader } from "../../components/general/MainPageHeader";
import { PageStack } from "../../components/info/PageStack";
import { InfoCard } from "../../components/info/InfoCard";

const aboutParagraphs = [
  "The Government Registration System (GRS) is an administrative platform designed to manage civil identity records and electoral eligibility for the Republic of Lebanon.",
  "Administrators can register and maintain citizen records across all five governorates, enroll eligible citizens as voters, and nominate candidates while issuing cryptographic voting and nomination tokens.",
  "GRS also serves as the authoritative verification backbone for the NeoVoting public election platform, ensuring that only verified, eligible citizens can register and participate once per election cycle.",
];

export const AboutPage = () => {
  return (
    <PageStack maxWidth="2xl">
      <MainPageHeader
        title="About the System"
        subtitle="Republic of Lebanon — Civil & Electoral Registry"
      />

      <InfoCard
        title="Government Registration System"
        subtitle="Overview"
        paragraphs={aboutParagraphs}
      />
    </PageStack>
  );
};
