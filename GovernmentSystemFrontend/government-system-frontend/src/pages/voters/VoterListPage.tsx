import { useState } from "react";
import { useVoters } from "../../hooks/useVoters";
import type { VoterResponseDTO } from "../../types/voter.types";
import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { PageStack } from "../../components/info/PageStack";
import { PagedTable } from "../../components/tables/PagedTable";

export const VoterListPage = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const {
    voters,
    isFetchingVoters,
    isFetchVotersError,
    fetchVotersError,
    refetchVoters,
  } = useVoters(page, pageSize);

  return (
    <PageStack maxWidth="5xl">
      <MainPageHeader
        title="Voters Records"
        subtitle="Officially Enrolled Voters and eligible for voting"
      />

      <PagedTable<VoterResponseDTO>
        title="Voters"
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
            key: "votingToken",
            header: "Voting Token",
            visibleFrom: "desktop",
          },
        ]}
        data={voters?.data}
        meta={voters}
        isFetching={isFetchingVoters}
        isError={isFetchVotersError}
        error={fetchVotersError}
        onRetry={refetchVoters}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        recordPaths={[
          { label: "Details", to: "/voters/details" },
          { label: "New Token", to: "/voters/new-token" },
          { label: "Delete", to: "/voters/delete" },
          { label: "Add New", to: "/voters/register" },
        ]}
        recordKey="nationalId"
      />
    </PageStack>
  );
};
