import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await api.post("/login", form);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert(res.data.message);

      navigate("/");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Invalid Email or Password"
      );

    }
  };


  return (

    <div
      className="
        min-h-screen
        flex
        justify-center
        items-center
        bg-zinc-100
        dark:bg-zinc-950
        transition
      "
    >

      <div
        className="
          bg-white
          dark:bg-zinc-900
          border
          border-zinc-200
          dark:border-zinc-800
          shadow-lg
          rounded-xl
          p-8
          w-96
        "
      >


        <h2
          className="
            text-3xl
            font-bold
            text-center
            mb-6
            text-zinc-900
            dark:text-white
          "
        >
          Login
        </h2>



        <form onSubmit={handleSubmit}>


          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="
              w-full
              p-3
              mb-4
              rounded-lg
              border
              border-zinc-300
              dark:border-zinc-700
              bg-white
              dark:bg-zinc-800
              text-zinc-900
              dark:text-white
              placeholder:text-zinc-400
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            required
          />



          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="
              w-full
              p-3
              mb-4
              rounded-lg
              border
              border-zinc-300
              dark:border-zinc-700
              bg-white
              dark:bg-zinc-800
              text-zinc-900
              dark:text-white
              placeholder:text-zinc-400
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            required
          />



          <button
            type="submit"
            className="
              w-full
              bg-blue-600
              text-white
              p-3
              rounded-lg
              font-medium
              hover:bg-blue-700
              transition
            "
          >
            Login
          </button>


        </form>



        <p
          className="
            text-center
            mt-4
            text-zinc-600
            dark:text-zinc-400
          "
        >

          Don't have an account?{" "}

          <Link
            to="/register"
            className="
              text-blue-600
              dark:text-blue-400
              font-semibold
              hover:underline
            "
          >
            Register
          </Link>

        </p>


      </div>

    </div>

  );
}