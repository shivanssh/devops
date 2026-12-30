import { useForm, type FieldValues } from "react-hook-form";

import "./Form.css";

const UserForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "all" });

  const handleFormSubmit = (data: FieldValues) => {
    console.log(data);
    console.log(errors);
  };

  return (
    <form className="form" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="form-element">
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          {...register("username", {
            required: "Username is required",
            minLength: {
              value: 2,
              message: "Username must be at least 2 characters long",
            },
          })}
        />
        {errors?.username && (
          <div className="error">{String(errors.username?.message ?? "")}</div>
        )}
      </div>

      <hr className="hr" />

      <div className="form-element">
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters long",
            },
          })}
        />
        {errors?.password && (
          <div className="error">{String(errors.password?.message ?? "")}</div>
        )}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default UserForm;
