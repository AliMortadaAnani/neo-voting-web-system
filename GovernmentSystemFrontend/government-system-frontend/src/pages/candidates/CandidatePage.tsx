import { MainPageHeader } from "../../components/general/MainPageHeader";
import { FeatureCard } from "../../components/general/FeatureCard";
import { PageStack } from "../../components/info/PageStack";

export const CandidatePage = () => {
  return (
    <PageStack maxWidth="xl" gap="sm">
      <MainPageHeader
        title="Candidate Registry"
        subtitle="Republic of Lebanon — Parliamentary Nominations"
      />

      <FeatureCard label="View Candidates Registry" link="/candidates/list" />
      <FeatureCard
        label="Search & View Candidate Details"
        link="/candidates/details"
      />
      <FeatureCard label="Nominate New Candidate" link="/candidates/register" />
      <FeatureCard
        label="Generate New Nomination Token"
        link="/candidates/new-token"
      />
      <FeatureCard label="Delete Candidate Record" link="/candidates/delete" />
    </PageStack>
  );
};
