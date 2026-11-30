import { MainPageHeader } from "../../components/general/MainPageHeader";
import { FeatureCard } from "../../components/general/FeatureCard";
import { PageStack } from "../../components/info/PageStack";

export const VoterPage = () => {
  return (
    <PageStack maxWidth="xl" gap="sm">
      <MainPageHeader
        title="Voter Registry"
        subtitle="Republic of Lebanon — Electoral Roll"
      />

      <FeatureCard label="View Voters Registry" link="/voters/list" />
      <FeatureCard label="Search & View Voter Details" link="/voters/details" />
      <FeatureCard label="Enroll New Voter" link="/voters/register" />
      <FeatureCard label="Generate New Voting Token" link="/voters/new-token" />
      <FeatureCard label="Delete Voter Record" link="/voters/delete" />
    </PageStack>
  );
};
