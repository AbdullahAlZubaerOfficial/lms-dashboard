import { styles } from "@/app/styles/styles";
import React, { useState, FC, DragEvent } from "react";

interface Props {
  courseInfo: any;
  setCourseInfo: (courseInfo: any) => void;
  active: number;
  setActive: (active: number) => void;
}

const CourseInformation: FC<Props> = ({
  courseInfo,
  setCourseInfo,
  active,
  setActive,
}) => {
  const [dragging, setDragging] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActive(active + 1);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        if (reader.readyState === 2 && reader.result) {
          setCourseInfo({ ...courseInfo, thumbnail: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2 && reader.result) {
          setCourseInfo({ ...courseInfo, thumbnail: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-[90%] md:w-[80%] m-auto mt-8 md:mt-24">
      <form onSubmit={handleSubmit}>
        {/* Course Name */}
        <div className={`${styles.label} mb-5`}>
          <label htmlFor="name">Course Name</label>
          <input
            type="text"
            name="name"
            required
            value={courseInfo.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setCourseInfo({ ...courseInfo, name: e.target.value });
            }}
            id="name"
            placeholder="MERN stack LMS platform with next 13"
            className={`${styles.input}`}
          />
        </div>

        {/* Course Description */}
        <div className="mb-5">
          <label className={`${styles.label}`}>Course Description</label>
          <textarea
            name="description"
            id="description"
            cols={30}
            rows={6}
            placeholder="Write something amazing...."
            className={`${styles.input} !h-min !py-2 resize-none`}
            value={courseInfo.description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
              setCourseInfo({ ...courseInfo, description: e.target.value });
            }}
          />
        </div>

        {/* Price Section */}
        <div className="w-full flex flex-col md:flex-row justify-between gap-4 mb-5">
          <div className="w-full md:w-[45%]">
            <label className={`${styles.label}`} htmlFor="price">
              Course Price
            </label>
            <input
              type="number"
              name="price"
              required
              value={courseInfo.price}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setCourseInfo({ ...courseInfo, price: e.target.value });
              }}
              id="price"
              placeholder="29"
              className={`${styles.input}`}
              min="0"
            />
          </div>
          <div className="w-full md:w-[45%]">
            <label className={`${styles.label}`} htmlFor="estimatedPrice">
              Estimated Price (Optional)
            </label>
            <input
              type="number"
              name="estimatedPrice"
              value={courseInfo.estimatedPrice}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setCourseInfo({ ...courseInfo, estimatedPrice: e.target.value });
              }}
              id="estimatedPrice"
              placeholder="79"
              className={`${styles.input}`}
              min="0"
            />
          </div>
        </div>

        {/* Course Tags */}
        <div className="mb-5">
          <label className={`${styles.label}`} htmlFor="tags">
            Course Tags
          </label>
          <input
            type="text"
            name="tags"
            required
            value={courseInfo.tags}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setCourseInfo({ ...courseInfo, tags: e.target.value });
            }}
            id="tags"
            placeholder="MERN stack, LMS platform, next 13, software"
            className={`${styles.input}`}
          />
        </div>

        {/* Level and Demo URL */}
        <div className="w-full flex flex-col md:flex-row justify-between gap-4 mb-5">
          <div className="w-full md:w-[45%]">
            <label className={`${styles.label}`} htmlFor="level">
              Course Level
            </label>
            <select
              name="level"
              required
              value={courseInfo.level}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                setCourseInfo({ ...courseInfo, level: e.target.value });
              }}
              id="level"
              className={`${styles.input} bg-transparent`}
            >
              <option value="" className="bg-white dark:bg-gray-800">Select Level</option>
              <option value="Beginner" className="bg-white dark:bg-gray-800">Beginner</option>
              <option value="Intermediate" className="bg-white dark:bg-gray-800">Intermediate</option>
              <option value="Expert" className="bg-white dark:bg-gray-800">Expert</option>
            </select>
          </div>
          <div className="w-full md:w-[45%]">
            <label className={`${styles.label}`} htmlFor="demoUrl">
              Demo Url
            </label>
            <input
              type="text"
              name="demoUrl"
              required
              value={courseInfo.demoUrl}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setCourseInfo({ ...courseInfo, demoUrl: e.target.value });
              }}
              id="demoUrl"
              placeholder="https://example.com/demo"
              className={`${styles.input}`}
            />
          </div>
        </div>

        {/* Thumbnail Upload - Updated for full responsive image */}
        <div className="w-full mb-5">
          <label className={`${styles.label}`}>Course Thumbnail</label>
          <div
            className={`w-full min-h-[160px] md:min-h-[200px] border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer ${
              dragging ? "border-blue-500 bg-blue-50" : "border-gray-300"
            } ${courseInfo.thumbnail ? 'p-2' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById("fileInput")?.click()}
          >
            {courseInfo.thumbnail ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={courseInfo.thumbnail}
                  alt="course-thumbnail"
                  className="max-w-full max-h-[140px] md:max-h-[180px] w-auto h-auto object-contain rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-300 rounded-lg flex items-center justify-center">
                  <span className="text-white opacity-0 hover:opacity-100 text-sm text-center px-2">
                    Click to change thumbnail
                  </span>
                </div>
              </div>
            ) : (
              <span className="text-gray-500 text-center px-4">
                Drag and drop your thumbnail here or click to browse
                <br />
                <span className="text-sm">Supports: JPG, PNG, WebP</span>
              </span>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            id="fileInput"
            className="hidden"
            onChange={handleFileChange}
          />
          {courseInfo.thumbnail && (
            <div className="mt-2 text-center">
              <button
                type="button"
                onClick={() => setCourseInfo({ ...courseInfo, thumbnail: null })}
                className="text-red-500 text-sm hover:text-red-700"
              >
                Remove Thumbnail
              </button>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="w-full flex justify-end">
          <input
            type="submit"
            value="Next"
            className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer"
          />
        </div>
      </form>
    </div>
  );
};

export default CourseInformation;