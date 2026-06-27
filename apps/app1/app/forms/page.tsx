"use client";

import { useForm } from "react-hook-form";

type FormData = {
  firstName: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: number;
  gender: string;
  country: string;
  acceptTerms: boolean;
};

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormData>({
    defaultValues: {
      country: "india",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: FormData) => {
    console.log(data);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>User Registration</h2>

      <input
        placeholder="First Name"
        {...register("firstName", {
          required: "First name required",
          minLength: {
            value: 3,
            message: "Minimum 3 chars",
          },
          maxLength: {
            value: 20,
            message: "Maximum 20 chars",
          },
        })}
      />

      <p>{errors.firstName?.message}</p>

      <input
        placeholder="Email"
        {...register("email", {
          required: "Email required",
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Invalid email",
          },
        })}
      />

      <p>{errors.email?.message}</p>

      <input
        type="password"
        placeholder="Password"
        {...register("password", {
          required: "Password required",
          minLength: {
            value: 8,
            message: "Minimum 8 chars",
          },
          validate: {
            hasUpperCase: (value) =>
              /[A-Z]/.test(value) || "One uppercase required",

            hasNumber: (value) => /\d/.test(value) || "One number required",
          },
        })}
      />

      <p>{errors.password?.message}</p>

      <input
        type="password"
        placeholder="Confirm Password"
        {...register("confirmPassword", {
          validate: (value) => value === password || "Passwords do not match",
        })}
      />

      <p>{errors.confirmPassword?.message}</p>

      <input
        type="number"
        placeholder="Age"
        {...register("age", {
          valueAsNumber: true,
          required: "Age required",
          min: {
            value: 18,
            message: "Minimum age 18",
          },
          max: {
            value: 60,
            message: "Maximum age 60",
          },
        })}
      />

      <p>{errors.age?.message}</p>

      <div>
        <label>
          <input
            type="radio"
            value="male"
            {...register("gender", {
              required: "Gender required",
            })}
          />
          Male
        </label>

        <label>
          <input type="radio" value="female" {...register("gender")} />
          Female
        </label>
      </div>

      <p>{errors.gender?.message}</p>

      <select
        {...register("country", {
          required: "Country required",
        })}
      >
        <option value="india">India</option>

        <option value="usa">USA</option>

        <option value="uk">UK</option>
      </select>

      <p>{errors.country?.message}</p>

      <label>
        <input
          type="checkbox"
          {...register("acceptTerms", {
            required: "Please accept terms",
          })}
        />
        Accept Terms
      </label>

      <p>{errors.acceptTerms?.message}</p>

      <button type="button" onClick={() => setValue("firstName", "Pavan")}>
        Auto Fill Name
      </button>

      <button type="button" onClick={() => console.log(getValues())}>
        Print Values
      </button>

      <button type="submit" disabled={isSubmitting}>
        Submit
      </button>

      <p>
        Dirty:
        {String(isDirty)}
      </p>
    </form>
  );
}
