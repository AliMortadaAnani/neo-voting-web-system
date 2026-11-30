import { MainPageHeader } from "../../components/general/MainPageHeader";
import { FeatureCard } from "../../components/general/FeatureCard";
import { PageStack } from "../../components/info/PageStack";

export const DashboardPage = () => {
  return (
    <PageStack maxWidth="xl" gap="sm">
      <MainPageHeader
        title="Admin Dashboard"
        subtitle="Republic of Lebanon — System Sections"
      />

      <FeatureCard
        label="Citizens Management"
        description="View, search, register, update, and remove civil records"
        link="/citizens"
      />
      <FeatureCard
        label="Voters Management"
        description="Enroll voters, inspect records, and regenerate voting tokens"
        link="/voters"
      />
      <FeatureCard
        label="Candidates Management"
        description="Nominate candidates, view details, and manage nomination tokens"
        link="/candidates"
      />
    </PageStack>
  );
};
