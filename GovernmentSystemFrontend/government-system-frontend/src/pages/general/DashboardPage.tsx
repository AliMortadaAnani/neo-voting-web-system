import { MainPageHeader } from "../../components/general/MainPageHeader";
import { FeatureCard } from "../../components/general/FeatureCard";
import { PageStack } from "../../components/info/PageStack";

export const DashboardPage = () => {
  return (
    <PageStack maxWidth="xl" gap="sm">
      <MainPageHeader title="Admin Dashboard" subtitle="System Sections" />

      <FeatureCard
        label="Citizens Management"
        description="Register, view, search, update, and remove citizen records"
        link="/citizens"
      />
      <FeatureCard
        label="Voters Management"
        description="Enroll voters, view, search, delete records, and generate voting tokens"
        link="/voters"
      />
      <FeatureCard
        label="Candidates Management"
        description="Enroll candidates, view, search, delete records, and generate nomination tokens"
        link="/candidates"
      />
    </PageStack>
  );
};
