import { useCitizens } from "../../hooks/useCitizens";
import {
  GOVERNORATE_NAMES,
  type CitizenResponseDTO,
} from "../../types/citizen.types";
import { useState } from "react";
import { PagedTable } from "../../components/tables/PagedTable";
import { MainPageHeader } from "../../components/general/MainPageHeader";

export default function App() {
  const [page, setPage] = useState(3);
  const [pageSize, setPageSize] = useState(8);

  const {
    citizens,
    isFetchingCitizens,
    isFetchCitizensError,
    fetchCitizensError,
    refetchCitizens,
  } = useCitizens(page, pageSize);

  return (
    <>
      <PagedTable<CitizenResponseDTO>
        title="Citizens"
        columns={[
          { key: "id", header: "ID", visibleFrom: "desktop" },
          "nationalId", // omitted = always visible (mobile, tablet, desktop)
          { key: "firstName", header: "First Name" },
          { key: "lastName", header: "Last Name" },
          {
            key: "dateOfBirth",
            header: "Date of Birth",
            visibleFrom: "tablet", // hidden on mobile, visible on tablet & desktop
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
            visibleFrom: "desktop", // visible only on desktop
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
          { label: "About", to: "/about" },
          { label: "Dashboard", to: "/dashboard" },
        ]}
        recordKey="nationalId"
      />
    </>
  );
}
