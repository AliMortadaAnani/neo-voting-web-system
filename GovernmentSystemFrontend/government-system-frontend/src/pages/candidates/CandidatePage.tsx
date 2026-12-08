import { MainPageHeader } from "../../components/general/MainPageHeader";
import { FeatureCard } from "../../components/general/FeatureCard";
import { PageStack } from "../../components/info/PageStack";

export const CandidatePage = () => {
  return (
    <PageStack maxWidth="xl" gap="sm">
      <MainPageHeader
        title="Candidate Management"
        subtitle="Candidate Enrollment and Management Section"
      />

      <FeatureCard label="View Candidates Records" link="/candidates/list" />
      <FeatureCard
        label="Search & View Candidate Details"
        link="/candidates/details"
      />
      <FeatureCard label="Enroll New Candidate" link="/candidates/register" />
      <FeatureCard
        label="Generate New Nomination Token"
        link="/candidates/new-token"
      />
      <FeatureCard label="Delete Candidate Record" link="/candidates/delete" />
    </PageStack>
  );
};
