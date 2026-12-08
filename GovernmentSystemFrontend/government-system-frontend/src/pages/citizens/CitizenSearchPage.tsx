import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useCitizen } from "../../hooks/useCitizens";
import { useNationalIdSearch } from "../../hooks/useUtils";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CitizenSearchPage = () => {
  const { incomingId, searchDto, handleSearch } = useNationalIdSearch();

  const { citizen, isFetchingCitizen, isFetchCitizenError, fetchCitizenError } =
    useCitizen(searchDto);

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Search Citizen Record"
        subtitle="Search and view citizen details in the system"
      />

      <NationalIdFormCard
        title="Find Citizen"
        defaultNationalId={incomingId}
        isSubmitting={isFetchingCitizen}
        onSubmit={(data) => {
          handleSearch(data);
        }}
      />

      {isFetchingCitizen && (
        <LoadingSpinner fullScreen={false} label="Searching citizen..." />
      )}

      {isFetchCitizenError && <ServerErrorState error={fetchCitizenError} />}

      {citizen && !isFetchingCitizen && !isFetchCitizenError && (
        <DetailsCard
          title="Citizen Record"
          subtitle={citizen.nationalId}
          rows={[
            { label: "Record ID", value: citizen.id },
            { label: "National ID", value: citizen.nationalId },
            { label: "First Name", value: citizen.firstName },
            { label: "Last Name", value: citizen.lastName },
            { label: "Date of Birth", value: citizen.dateOfBirth },
            {
              label: "Governorate",
              value:
                GOVERNORATE_NAMES[citizen.governorate] ?? citizen.governorate,
            },
            {
              label: "Gender",
              value: citizen.gender === "M" ? "Male" : "Female",
            },
          ]}
        />
      )}
    </PageStack>
  );
};
