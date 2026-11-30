import { MainPageHeader } from "../../components/general/MainPageHeader";
import { FeatureCard } from "../../components/general/FeatureCard";
import { PageStack } from "../../components/info/PageStack";

export const CitizenPage = () => {
  return (
    <PageStack maxWidth="xl" gap="sm">
      <MainPageHeader
        title="Civil Registry"
        subtitle="Republic of Lebanon — Citizen Records"
      />

      <FeatureCard label="View Citizens Registry" link="/citizens/list" />
      <FeatureCard
        label="Search & View Citizen Details"
        link="/citizens/details"
      />
      <FeatureCard label="Register New Citizen" link="/citizens/register" />
      <FeatureCard label="Update Citizen Details" link="/citizens/edit" />
      <FeatureCard label="Delete Citizen Record" link="/citizens/delete" />
    </PageStack>
  );
};
