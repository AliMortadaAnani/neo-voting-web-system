import { useState } from "react";
import { useCitizens } from "../../hooks/useCitizens";
import {
  GOVERNORATE_NAMES,
  type CitizenResponseDTO,
} from "../../types/citizen.types";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { PageStack } from "../../components/info/PageStack";
import { PagedTable } from "../../components/tables/PagedTable";

export const CitizenListPage = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const {
    citizens,
    isFetchingCitizens,
    isFetchCitizensError,
    fetchCitizensError,
    refetchCitizens,
  } = useCitizens(page, pageSize);

  return (
    <PageStack maxWidth="5xl">
      <MainPageHeader
        title="Citizens Records"
        subtitle="Officially Registered Citizens and eligible for voting / nomination enrollment"
      />

      <PagedTable<CitizenResponseDTO>
        title="Citizens"
        columns={[
          { key: "id", header: "ID", visibleFrom: "desktop" },
          { key: "nationalId", header: "National ID" },
          { key: "firstName", header: "First Name" },
          { key: "lastName", header: "Last Name" },
          {
            key: "dateOfBirth",
            header: "Date of Birth",
            visibleFrom: "tablet",
          },
          {
            key: "governorate",
            header: "Governorate",
            visibleFrom: "tablet",
            render: (row) =>
              GOVERNORATE_NAMES[row.governorate] ?? row.governorate,
          },
          {
            key: "gender",
            header: "Gender",
            visibleFrom: "desktop",
            render: (row) => (row.gender === "M" ? "Male" : "Female"),
          },
        ]}
        data={citizens?.data}
        meta={citizens}
        isFetching={isFetchingCitizens}
        isError={isFetchCitizensError}
        error={fetchCitizensError}
        onRetry={refetchCitizens}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        recordPaths={[
          { label: "Details", to: "/citizens/details" },
          { label: "Update", to: "/citizens/edit" },
          { label: "Delete", to: "/citizens/delete" },
          { label: "Add New", to: "/citizens/register" },
        ]}
        recordKey="nationalId"
      />
    </PageStack>
  );
};
