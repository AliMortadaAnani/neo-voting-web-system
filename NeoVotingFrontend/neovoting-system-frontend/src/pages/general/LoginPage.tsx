import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schemas/auth.schemas";
import type { LoginRequestDTO } from "../../types/auth.types";
import { useAuth } from "../../hooks/useAuth";
import { Button } from "../../components/general/Button";
import { FormCard } from "../../components/forms/FormCard";
import { InputField } from "../../components/forms/InputField";

export const LoginPage = () => {
  const { login, isLoggingIn } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequestDTO>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      userName: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginRequestDTO) => {
    login(data);
  };

  return (
    <FormCard
      title="NeoVoting Login"
      subtitle="Log in to your portal"
      maxWidth="md"
      centered
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Username"
          type="text"
          autoComplete="username"
          placeholder="Enter username"
          disabled={isLoggingIn}
          error={errors.userName?.message}
          {...register("userName")}
        />

        <InputField
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter password"
          disabled={isLoggingIn}
          error={errors.password?.message}
          {...register("password")}
        />

        <Button
          type="submit"
          label={isLoggingIn ? "Logging In..." : "Log In"}
          color="green"
          size="md"
          isLoading={isLoggingIn}
        />
      </form>
    </FormCard>
  );
};
