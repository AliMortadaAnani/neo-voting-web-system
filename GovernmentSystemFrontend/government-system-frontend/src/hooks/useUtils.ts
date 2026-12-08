import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function useGoBack(fallback: number = -1) {
  const navigate = useNavigate();

  return () => {
    navigate(fallback);
  };
}

export function useNationalIdSearch() {
  const location = useLocation();
  const incomingId = (location.state as { id?: string } | null)?.id ?? "";

  const [searchDto, setSearchDto] = useState<{ nationalId: string } | null>(
    incomingId ? { nationalId: incomingId } : null,
  );

  const handleSearch = (data: { nationalId: string }) => {
    {
      setSearchDto(data);
    }
  };

  const clearSearch = () => setSearchDto(null);

  return {
    incomingId,
    searchDto,
    handleSearch,
    clearSearch,
  };
}
