import { useUpdatePasswordMutation } from "@/redux/features/user/userApi";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ChangePassword: React.FC = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [updatePassword, {isSuccess, error}] = useUpdatePasswordMutation();
  
  const passwordChangeHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      toast.error("Password do not match");
      return;
    }
    
    await updatePassword({ oldPassword, newPassword });
  }

  useEffect(() => {
    if (isSuccess) {
      toast.success("Password changed successfully");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
    if (error) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isSuccess, error]);

  return (
    <div className="flex items-center justify-center bg-gradient-to-b text-white">
      <div className="w-full max-w-md bg-black/40 rounded-2xl shadow-lg p-8 border border-gray-700">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Change Password
        </h2>
        <form onSubmit={passwordChangeHandler} className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-gray-300">
              Enter your old password
            </label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 focus:border-cyan-400 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-300">
              Enter your new password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 focus:border-cyan-400 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-300">
              Enter your confirm password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 focus:border-cyan-400 focus:outline-none"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 border border-cyan-400 rounded-md text-white hover:bg-cyan-400 hover:text-black transition duration-300"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;