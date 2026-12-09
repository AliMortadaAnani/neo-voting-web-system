import { useQuery } from "@tanstack/react-query";
import { testCandidateEndpoint } from "../../services/auth.services";
import { useAuthContext } from "../../contexts/AuthContext";
import type { AppError } from "../../api/api";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { Button } from "../../components/general/Button";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CandidateDashboardPage = () => {
  const { user } = useAuthContext();

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery<
    string,
    AppError
  >({
    queryKey: ["auth", "test-candidate"],
    queryFn: testCandidateEndpoint,
  });

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Candidate Portal"
        subtitle="Role-Protected Test Endpoint"
      />

      {isLoading && (
        <LoadingSpinner
          fullScreen={false}
          label="Verifying candidate access..."
        />
      )}

      {isError && <ServerErrorState error={error} />}

      {data && !isLoading && !isError && (
        <DetailsCard
          title="Candidate Session Verified"
          subtitle={user?.username}
          rows={[
            { label: "Username", value: user?.username },
            { label: "Role", value: user?.role },
            { label: "App User ID", value: user?.appUserId },
            { label: "Account ID", value: user?.accountId ?? "N/A" },
            { label: "API Response", value: data },
          ]}
          action={
            <Button
              label={isFetching ? "Testing..." : "Re-test Endpoint"}
              color="green"
              size="sm"
              isLoading={isFetching}
              onClick={() => refetch()}
            />
          }
        />
      )}
    </PageStack>
  );
};
