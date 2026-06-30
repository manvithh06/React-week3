import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../schemas/userSchema";

function SignupForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data) => {
    // mock submit endpoint
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Signed up:", data);
    setSubmitted(true);
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Sign up</h2>

      <div className="field">
        <label>Email</label>
        <input {...register("email")} placeholder="you@example.com" />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

      <div className="field">
        <label>Password</label>
        <input type="password" {...register("password")} />
        {errors.password && <p className="error">{errors.password.message}</p>}
      </div>

      <div className="field">
        <label>Confirm password</label>
        <input type="password" {...register("confirmPassword")} />
        {errors.confirmPassword && <p className="error">{errors.confirmPassword.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </button>

      {submitted && <p className="success">Account created!</p>}
    </form>
  );
}

export default SignupForm;