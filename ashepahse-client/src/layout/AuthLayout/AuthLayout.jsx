import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import authImage from "../../assets/img/man2.jpg";
import useAuth from "../../hooks/useAuth/useAuth";
import Navbar from "../../components/shared/Navbar/Navbar";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useAxios from "../../hooks/axios/useAxios/useAxios";

const AuthLayout = () => {
  const { user, loading, googleSignIn, signIn, createUser } = useAuth();
  const [activeModal, setActiveModal] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const navigate = useNavigate();
  const from = location.state?.from || "/";
  const axiosInstance = useAxios();

  // Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeModal = () => {
    setActiveModal(null);
  };

  const AuthModal = ({ type }) => {
    const isSignUp = type === "signup";

    const {
      register,
      handleSubmit,
      formState: { errors },
      watch,
      reset,
    } = useForm({
      mode: "onChange",
    });

    // Watch password for confirmation (signup only)
    const password = watch("password");

    // Form submission handlers
    const onSubmitSignUp = (data) => {
      const { email, password } = data;
      // console.log(email, password);
      createUser(email, password).then(async (result) => {
        // console.log(result);

        const userInfo = {
          email: email,
          role: "user",
          created_at: new Date().toISOString(),
          last_log_in: new Date().toISOString(),
        };

        const userRes = await axiosInstance.post("/users", userInfo);
        // console.log(userRes.data);

        navigate(from);
      });
      // Add your signup logic here
      closeModal();
      reset();
    };

    const onSubmitSignIn = (data) => {
      const { email, password } = data;
      console.log(email, password);
      signIn(email, password).then(async (result) => {
        console.log(result);
        navigate(from);
      });
      closeModal();
      reset();
    };

    // Reset form when modal closes
    useEffect(() => {
      if (!activeModal) {
        reset();
      }
    }, [activeModal, reset]);

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex md:items-center justify-center bg-black/50 z-50"
        >
          {isMobile ? (
            // Mobile View
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ damping: 30, stiffness: 400 }}
              className="bg-white w-full h-full flex flex-col relative"
            >
              {/* Header */}
              <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 p-2"
                >
                  <IoClose className="w-6 h-6" />
                </button>
                <h2 className="text-lg font-semibold">
                  {isSignUp ? "Create Account" : "Sign In"}
                </h2>
                <div className="w-10"></div>
              </div>

              {/* Form Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <form
                  onSubmit={handleSubmit(
                    isSignUp ? onSubmitSignUp : onSubmitSignIn
                  )}
                >
                  <div className="space-y-4">
                    {/* Email Field */}
                    <div>
                      <label className="block text-[12px] text-start text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: "Email is invalid",
                          },
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-start font-light text-[12px] mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="block text-[12px] text-start text-gray-700 mb-1">
                        Password
                      </label>
                      <input
                        type="password"
                        {...register("password", {
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your password"
                      />
                      {errors.password && (
                        <p className="text-red-500 text-start font-light text-[12px] mt-1">
                          {errors.password.message}
                        </p>
                      )}
                    </div>

                    {/* Confirm Password (SignUp only) */}
                    {isSignUp && (
                      <div>
                        <label className="block text-[12px] text-start text-gray-700 mb-1">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          {...register("confirmPassword", {
                            required: "Please confirm your password",
                            validate: (value) =>
                              value === password || "Passwords do not match",
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Confirm your password"
                        />
                        {errors.confirmPassword && (
                          <p className="text-red-500 text-start font-light text-[12px] mt-1">
                            {errors.confirmPassword.message}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-black text-white py-3 px-4 rounded-full hover:bg-gray-800 transition-colors font-medium text-base"
                    >
                      {isSignUp ? "Create Account" : "Sign In"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            // Desktop View
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-2xl shadow-lg flex flex-col relative"
            >
              {/* Header */}
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100"
                >
                  <IoClose className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-semibold">
                  {isSignUp ? "Create Account" : "Sign In"}
                </h2>
                <div className="w-10"></div>
              </div>

              {/* Form Content */}
              <div className="p-6">
                <form
                  onSubmit={handleSubmit(
                    isSignUp ? onSubmitSignUp : onSubmitSignIn
                  )}
                >
                  <div className="space-y-4">
                    {/* Email Field */}
                    <div>
                      <label className="block text-sm text-gray-700 text-start mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: "Email is invalid",
                          },
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-start text-sm mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="block text-sm text-gray-700 text-start mb-1">
                        Password
                      </label>
                      <input
                        type="password"
                        {...register("password", {
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your password"
                      />
                      {errors.password && (
                        <p className="text-red-500 text-sm text-start mt-1">
                          {errors.password.message}
                        </p>
                      )}
                    </div>

                    {/* Confirm Password (SignUp only) */}
                    {isSignUp && (
                      <div>
                        <label className="block text-sm text-gray-700 text-start mb-1">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          {...register("confirmPassword", {
                            required: "Please confirm your password",
                            validate: (value) =>
                              value === password || "Passwords do not match",
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Confirm your password"
                        />
                        {errors.confirmPassword && (
                          <p className="text-red-500 text-start text-sm mt-1">
                            {errors.confirmPassword.message}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-black text-white py-3 px-4 rounded-full hover:bg-gray-800 transition-colors font-medium text-base"
                    >
                      {isSignUp ? "Create Account" : "Sign In"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="bg-white pt-24">
      {/* Main Container - Centered for mobile/tablet, left for desktop */}
      <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start justify-center lg:justify-start text-center lg:text-left mx-auto px-4">
        {/* Navbar */}
        <Navbar />

        {/* Image Section - Centered on all screens */}
        <div className="lg:w-1/2 w-full h-full flex justify-center order-2 lg:order-1">
          <div className="w-full flex items-center justify-center">
            <img
              src={authImage}
              alt="Authentication"
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>
        </div>

        {/* Form Section - Centered on mobile/tablet, left on desktop */}
        <div className="lg:w-1/2 w-full flex justify-center order-1 lg:order-2">
          <div className="w-full max-w-md mx-auto lg:mx-0">
            {/* Welcome Heading */}
            <h1 className="mb-8 lg:mb-12 text-4xl lg:text-5xl font-extrabold text-gray-900">
              Welcome to Ashepashe
            </h1>

            <div className="w-full">
              {/* Join Today Heading */}
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Join Today
              </h2>

              {/* Social Login Buttons */}
              <div className="space-y-4 mb-4">
                <button className="w-full flex items-center justify-center gap-4 px-4 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                  <FcGoogle className="w-5 h-5" />
                  <span className="text-base font-normal text-gray-700">
                    Sign Up with Google
                  </span>
                </button>

                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                  <FaFacebook className="w-5 h-5 text-blue-600" />
                  <span className="text-base font-normal text-gray-700">
                    Sign Up with Facebook
                  </span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-white text-gray-500 text-sm">
                    OR
                  </span>
                </div>
              </div>

              {/* Create Account Button */}
              <button
                onClick={() => setActiveModal("signup")}
                className="w-full bg-black text-white font-semibold py-3 px-4 rounded-full hover:bg-gray-800 transition-colors text-base mb-8"
              >
                Create Account
              </button>

              {/* Already Have Account Section */}
              <div className="border-t border-gray-200 pt-8">
                <h2 className="font-bold text-xl text-gray-900 mb-4">
                  Already Have an Account?
                </h2>

                {/* Sign In Button */}
                <button
                  onClick={() => setActiveModal("signin")}
                  className="w-full bg-white text-gray-900 font-semibold py-3 px-4 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors text-base"
                >
                  Sign In
                </button>
              </div>

              {/* Footer */}
              <div className="mt-8">
                <p className="text-gray-500 text-xs lg:text-sm leading-relaxed">
                  By continuing, you agree to our{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 font-medium underline"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 font-medium underline"
                  >
                    Privacy Policy
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modals */}
      {activeModal === "signup" && <AuthModal type="signup" />}
      {activeModal === "signin" && <AuthModal type="signin" />}
    </div>
  );
};

export default AuthLayout;
