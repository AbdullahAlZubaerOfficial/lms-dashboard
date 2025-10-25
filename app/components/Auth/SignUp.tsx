import React, { FC, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiFillGithub,
} from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { styles } from "@/app/styles/styles";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";

interface Props {
  setRoute: (route: string) => void;
}

const schema = Yup.object().shape({
  name: Yup.string().required("Please enter your name"),
  email: Yup.string()
    .email("Invalid email!")
    .required("Please enter your email"),
  password: Yup.string()
    .required("Please enter your password!")
    .min(6, "Password must be at least 6 characters"),
});

const SignUp: FC<Props> = ({ setRoute }) => {
  const [show, setShow] = useState(false);
  const [registerUser, { data, error, isSuccess }] = useRegisterMutation(); // ✅ renamed variable to avoid conflicts

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: schema,
    onSubmit: async ({ name, email, password }) => {
      await registerUser({ name, email, password });
    },
  });

  const { errors, touched, values, handleChange, handleSubmit } = formik;

  useEffect(() => {
    if (isSuccess) {
      const message = data?.message || "Registration Successful";
      toast.success(message);
      setRoute("Verification");
    }

    if (error && "data" in error) {
      const err = error as any;
      toast.error(err.data?.message || "Registration failed");
    }
  }, [isSuccess, error, data, setRoute]);

  return (
    <div className="w-full max-w-md mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 className={`${styles.title} text-2xl sm:text-3xl lg:text-[25px]`}>
          Join to ELearning
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-6 sm:mt-8 space-y-5 sm:space-y-6"
        >
          {/* Name */}
          <div>
            <label
              className={`${styles.label} block text-sm sm:text-base`}
              htmlFor="name"
            >
              Enter your Name
            </label>
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              id="name"
              placeholder="Enter your name"
              className={`${
                errors.name && touched.name
                  ? "border-red-500"
                  : "border-gray-300 dark:border-gray-600"
              } ${styles.input} mt-2 sm:mt-3 text-sm sm:text-base`}
            />
            {errors.name && touched.name && (
              <span className="text-red-500 text-xs sm:text-sm mt-1 block">
                {errors.name}
              </span>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              className={`${styles.label} block text-sm sm:text-base`}
              htmlFor="email"
            >
              Enter your Email
            </label>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              id="email"
              placeholder="SignUpemail@gmail.com"
              className={`${
                errors.email && touched.email
                  ? "border-red-500"
                  : "border-gray-300 dark:border-gray-600"
              } ${styles.input} mt-2 sm:mt-3 text-sm sm:text-base`}
            />
            {errors.email && touched.email && (
              <span className="text-red-500 text-xs sm:text-sm mt-1 block">
                {errors.email}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <label
              className={`${styles.label} block text-sm sm:text-base`}
              htmlFor="password"
            >
              Enter your Password
            </label>
            <input
              type={show ? "text" : "password"}
              name="password"
              value={values.password}
              onChange={handleChange}
              id="password"
              placeholder="password!@%"
              className={`${
                errors.password && touched.password
                  ? "border-red-500"
                  : "border-gray-300 dark:border-gray-600"
              } ${styles.input} mt-2 sm:mt-3 pr-10 text-sm sm:text-base`}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              onClick={() => setShow(!show)}
            >
              {show ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
            </button>
            {errors.password && touched.password && (
              <span className="text-red-500 text-xs sm:text-sm mt-1 block">
                {errors.password}
              </span>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-[#2190ff] text-white py-3 px-4 rounded-lg font-Poppins font-medium text-sm sm:text-base hover:bg-[#1a7cd6] transition-colors duration-300"
            >
              Sign Up
            </button>
          </div>

          {/* Social */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-4">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg font-medium text-sm sm:text-base hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-300"
              >
                <FcGoogle size={20} />
                <span>Google</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-gray-800 dark:bg-gray-900 text-white py-2 px-4 rounded-lg font-medium text-sm sm:text-base hover:bg-gray-900 dark:hover:bg-gray-800 transition-colors duration-300"
              >
                <AiFillGithub size={20} />
                <span>Github</span>
              </button>
            </div>
          </div>

          {/* Sign in link */}
          <div className="text-center mt-6">
            <span className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setRoute("Login")}
                className="text-[#2190ff] hover:text-[#1a7cd6] font-medium transition-colors duration-300"
              >
                Sign in
              </button>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
