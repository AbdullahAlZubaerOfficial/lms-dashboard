import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AiOutlineCamera } from "react-icons/ai";
import avatarIcon from "../../../public/avatar.png";
import { useUpdateAvatarMutation, useEditProfileMutation } from "@/redux/features/user/userApi";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import toast from "react-hot-toast";

interface Props {
  avatar: string | null;
  user: any;
}

const ProfileInfo: React.FC<Props> = ({ avatar, user }) => {
  const [name, setName] = useState(user?.name || "");
  const [updateAvatar, { isSuccess, error }] = useUpdateAvatarMutation();
  const [editProfile, { isSuccess: success, error: updateError }] = useEditProfileMutation();
  const [loadUser, setLoadUser] = useState(false);
  useLoadUserQuery(undefined, { skip: !loadUser });

  const imageHandler = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileReader = new FileReader();
    fileReader.onload = () => {
      if (fileReader.readyState === 2) {
        const avatar = fileReader.result;
        updateAvatar(avatar);
      }
    };
    fileReader.readAsDataURL(file);
  };

  useEffect(() => {
    if (isSuccess || success) {
      setLoadUser(true);
      setTimeout(() => setLoadUser(false), 1000);
    }
    if (error || updateError) {
      console.log("Update error:", error || updateError);
      toast.error("Failed to update profile!");
    }
    if (isSuccess) {
      toast.success("Avatar updated successfully!");
    }
    if (success) {
      toast.success("Profile updated successfully!");
    }
  }, [isSuccess, error, success, updateError]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (name.trim() !== "") {
      await editProfile({ name });
    } else {
      toast.error("Name field cannot be empty!");
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-800">
      {/* Avatar Section */}
      <div className="flex flex-col items-center">
        <div className="relative">
          <Image
            src={user?.avatar?.url || avatar || avatarIcon}
            alt="Profile"
            width={90}
            height={90}
            className="rounded-full object-cover shadow-sm border border-gray-300 dark:border-gray-700"
          />
          <label htmlFor="avatar">
            <div className="absolute bottom-1 right-1 bg-[#37a39a] p-1.5 rounded-full cursor-pointer hover:scale-110 transition-transform shadow-sm">
              <AiOutlineCamera className="text-white text-sm" />
            </div>
          </label>
          <input
            id="avatar"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={imageHandler}
          />
        </div>

        <h2 className="mt-3 text-lg font-semibold text-gray-800 dark:text-white">
          {user?.name || "User"}
        </h2>
        <p className="text-gray-500 text-sm">{user?.email || "user@example.com"}</p>
      </div>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white focus:ring-2 focus:ring-[#37a39a] focus:outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            value={user?.email || ""}
            disabled
            className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-500 cursor-not-allowed"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-[#37a39a] hover:bg-[#2e8a84] text-white font-medium rounded-lg transition-all duration-300"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default ProfileInfo;