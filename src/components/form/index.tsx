import { useForm, type FieldValues } from "react-hook-form";

import "./Form.css";
import { userFormSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod/src/index.js";

const UserForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "all", resolver: zodResolver(userFormSchema) });

  const handleFormSubmit = (data: FieldValues) => {
    console.log(data);
  };

  return (
    <form className="form" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="form-element">
        <label htmlFor="username">Username:</label>
        <input type="text" {...register("username")} />
        {errors?.username && (
          <div className="error">{String(errors.username?.message ?? "")}</div>
        )}
      </div>

      <hr className="hr" />

      <div className="form-element">
        <label htmlFor="password">Password:</label>
        <input type="password" {...register("password")} />
        {errors?.password && (
          <div className="error">{String(errors.password?.message ?? "")}</div>
        )}
      </div>

      <hr className="hr" />

      <div className="form-element">
        <label htmlFor="mobileNumber">Mobile Number:</label>
        <input type="number" {...register("mobileNumber")} />
        {errors?.mobileNumber && (
          <div className="error">
            {String(errors.mobileNumber?.message ?? "")}
          </div>
        )}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default UserForm;
