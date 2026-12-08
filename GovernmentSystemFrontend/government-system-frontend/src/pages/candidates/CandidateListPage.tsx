import { useState } from "react";
import { useCandidates } from "../../hooks/useCandidates";
import type { CandidateResponseDTO } from "../../types/candidate.types";
import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { PageStack } from "../../components/info/PageStack";
import { PagedTable } from "../../components/tables/PagedTable";

export const CandidateListPage = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const {
    candidates,
    isFetchingCandidates,
    isFetchCandidatesError,
    fetchCandidatesError,
    refetchCandidates,
  } = useCandidates(page, pageSize);

  return (
    <PageStack maxWidth="5xl">
      <MainPageHeader
        title="Candidates Records"
        subtitle="Officially Enrolled Candidates and eligible for nomination"
      />

      <PagedTable<CandidateResponseDTO>
        title="Candidates"
        columns={[
          { key: "id", header: "ID", visibleFrom: "desktop" },
          { key: "nationalId", header: "National ID" },
          { key: "firstName", header: "First Name" },
          { key: "lastName", header: "Last Name" },
          {
            key: "governorate",
            header: "Governorate",
            visibleFrom: "tablet",
            render: (row) =>
              GOVERNORATE_NAMES[row.governorate] ?? row.governorate,
          },
          {
            key: "nominationToken",
            header: "Nomination Token",
            visibleFrom: "desktop",
          },
        ]}
        data={candidates?.data}
        meta={candidates}
        isFetching={isFetchingCandidates}
        isError={isFetchCandidatesError}
        error={fetchCandidatesError}
        onRetry={refetchCandidates}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        recordPaths={[
          { label: "Details", to: "/candidates/details" },
          { label: "New Token", to: "/candidates/new-token" },
          { label: "Delete", to: "/candidates/delete" },
          { label: "Add New", to: "/candidates/register" },
        ]}
        recordKey="nationalId"
      />
    </PageStack>
  );
};
