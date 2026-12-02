import { useForm, useWatch } from 'react-hook-form';
import './Signup.css';
export default function Signup() {

  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {

    try {
      let response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userName, email, password, role })
      });

      let finalresponse = await response.json();
      alert(finalresponse.msg);

    } catch (err) {
      console.log(err);
    }
  };

  const userName = useWatch({ control, name: "userName", defaultValue: "" });
  const email = useWatch({ control, name: "Email", defaultValue: "" });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  const role = useWatch({ control, name: "role", defaultValue: "" });

  return (<center>
    <div className="signup-container">
      <h2>Sign Up</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <div className="form-group">
          <input
            type="text"
            placeholder="Username"
            {...register("userName", {
              required: true,
              maxLength: 80
            })}
          />
          {errors.userName && <p>Username is required</p>}
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            {...register("Email", {
              required: true,
              pattern: /^\S+@\S+$/i
            })}
          />
          {errors.Email && <p>Enter a valid email</p>}
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: true,
              minLength: 8
            })}
          />
          {errors.password && <p>Password must have 8 characters</p>}
        </div>

        <div className="form-group">
          <select {...register("role", { required: true })}>
            <option value="">Select Role</option>
            <option value="seller">Seller</option>
            <option value="buyer">Buyer</option>
            <option value="admin">Admin</option>
          </select>
          {errors.role && <p>Please select a role</p>}
        </div>

        <button type="submit">Sign Up</button>

      </form>
    </div>
    </center>
  );
}