import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormCard } from "./FormCard";
import { InputField } from "./InputField";
import { Button } from "../general/Button";

const nationalIdSchema = z.object({
  nationalId: z
    .string()
    .trim()
    .min(1, "National ID is required")
    .max(100, "Maximum 100 characters"),
});

type NationalIdFormData = z.infer<typeof nationalIdSchema>;

type NationalIdFormCardProps = {
  title: string;
  defaultNationalId?: string;
  submitLabel?: string;
  loadingLabel?: string;
  isSubmitting?: boolean;
  onSubmit: (data: NationalIdFormData) => void;
};

export const NationalIdFormCard = ({
  title,
  defaultNationalId = "",
  submitLabel = "Search",
  loadingLabel = "Searching...",
  isSubmitting = false,
  onSubmit,
}: NationalIdFormCardProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NationalIdFormData>({
    resolver: zodResolver(nationalIdSchema),
    defaultValues: {
      nationalId: defaultNationalId,
    },
  });

  return (
    <FormCard title={title} maxWidth="lg">
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="National ID"
          type="text"
          placeholder="Enter National ID"
          disabled={isSubmitting}
          error={errors.nationalId?.message}
          {...register("nationalId")}
        />

        <Button
          type="submit"
          label={isSubmitting ? loadingLabel : submitLabel}
          color="green"
          size="md"
          isLoading={isSubmitting}
        />
      </form>
    </FormCard>
  );
};
