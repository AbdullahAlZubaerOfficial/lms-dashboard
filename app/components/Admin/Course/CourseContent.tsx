"use client"
import { styles } from '@/app/styles/styles';
import React, { FC, useState } from 'react'
import { AiOutlineDelete } from 'react-icons/ai';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import { BsPencil } from 'react-icons/bs';
import toast from 'react-hot-toast';

interface Props {
    active: number;
    setActive: (active:number) => void;
    courseContentData: any;
    setCourseContentData: (courseContentData: any ) => void;
    handleSubmit: any;
}

const CourseContent: FC<Props> = ({
    courseContentData,
    setCourseContentData,
    active,
    setActive,
    handleSubmit: handleCourseSubmit
}) => {
    const [isCollapsed, setIsCollapsed] = useState(
        Array(courseContentData.length).fill(false)
    );

    const handleSubmit = (e: any) => {
        e.preventDefault();
    };

    const handleCollapseToggle = (index: number) => {
        const updatedCollapsed = [...isCollapsed];
        updatedCollapsed[index] = !updatedCollapsed[index];
        setIsCollapsed(updatedCollapsed);
    }

    const handleRemoveLink = (index: number, linkIndex:number) => {
        const updatedData = [...courseContentData];
        updatedData[index].links.splice(linkIndex, 1);
        setCourseContentData(updatedData);
    }
    
    const handleAddLink = (index:number) => {
        const updatedData = [...courseContentData];
        updatedData[index].links.push({title:"",url:""});
        setCourseContentData(updatedData);
    }

    const addNewSection = () => {
        if(
            courseContentData[courseContentData.length - 1]?.title === "" ||
            courseContentData[courseContentData.length - 1]?.description === "" ||
            courseContentData[courseContentData.length - 1]?.videoUrl === "" ||
            courseContentData[courseContentData.length - 1]?.videoLength === "" ||
            courseContentData[courseContentData.length - 1]?.links[0]?.title === "" ||
            courseContentData[courseContentData.length - 1]?.links[0]?.url === ""
        ){
            toast.error("Please fill all the fields first");
            return;
        }
        
        const newVideoSection = `Section ${courseContentData.length + 1}`;
        const newContent = {
            videoUrl: "",
            title: "",
            description: "",
            videoSection: newVideoSection,
            videoLength: "",
            links: [{ title: "", url: "" }],
            suggestion: ""
        };
        setCourseContentData([...courseContentData, newContent]);
        setIsCollapsed([...isCollapsed, false]);
    }

    const newContentHandler = (item: any) => {
        if(item.title === "" || item.videoUrl === "" || item.videoLength === "" || item.description === "" || item.links[0]?.title === "" || item.links[0]?.url === "") {
            toast.error("Please fill all the fields first!")
        } else {
            let newVideoSection = "";
            if(courseContentData.length > 0) {
                const lastVideoSection = courseContentData[courseContentData.length - 1].videoSection;
                if(lastVideoSection) {
                    newVideoSection = lastVideoSection;
                }
            }
            const newContent = {
                videoUrl: "",
                title: "",
                description: "",
                videoSection: newVideoSection,
                videoLength: "",
                links: [{ title: "", url: "" }],
                suggestion: ""
            };
            setCourseContentData([...courseContentData, newContent]);
            setIsCollapsed([...isCollapsed, false]);
        }
    }

    const handleNext = () => {
        if(
            courseContentData[courseContentData.length - 1]?.title === "" ||
            courseContentData[courseContentData.length - 1]?.description === "" ||
            courseContentData[courseContentData.length - 1]?.videoUrl === "" ||
            courseContentData[courseContentData.length - 1]?.videoLength === "" ||
            courseContentData[courseContentData.length - 1]?.links[0]?.title === "" ||
            courseContentData[courseContentData.length - 1]?.links[0]?.url === ""
        ){
            toast.error("Please fill all the fields for the last content!");
            return;
        }
        
        // Call handleCourseSubmit to submit the data before navigating
        handleCourseSubmit();
        setActive(active + 1);
    }

    const handlePrev = () => {
        setActive(active - 1);
    }

    return (
        <div className='w-full lg:w-[80%] m-auto mt-8 md:mt-12 lg:mt-24 p-3 md:p-6'>
            <form onSubmit={handleSubmit}>
                {courseContentData?.map((item: any, index: number) => {
                    const showSectionInput = 
                        index === 0 || 
                        item.videoSection !== courseContentData[index - 1]?.videoSection;

                    return (
                        <div key={index} 
                            className={`w-full bg-[#cdc8c817] p-3 md:p-4 rounded-lg ${
                                showSectionInput ? "mt-6 md:mt-8 lg:mt-10" : "mb-0"
                            }`}
                        >   

                            {showSectionInput && (
                                <div className='flex w-full items-center mb-3 md:mb-4'>
                                    <input 
                                        type='text'
                                        className={`text-base md:text-[18px] lg:text-[20px] ${
                                            item.videoSection === "Untitled Section" ? "w-[120px] md:w-[150px] lg:w-[170px]" : "w-auto"
                                        } font-Poppins cursor-pointer dark:text-white text-black bg-transparent outline-none border-b border-gray-300 dark:border-gray-600 focus:border-blue-500`}
                                        value={item.videoSection}
                                        onChange={(e) => {
                                            const updatedData = [...courseContentData];
                                            updatedData[index].videoSection = e.target.value;
                                            // Update all contents in the same section
                                            for(let i = index; i < courseContentData.length; i++) {
                                                if(courseContentData[i].videoSection === item.videoSection) {
                                                    updatedData[i].videoSection = e.target.value;
                                                } else {
                                                    break;
                                                }
                                            }
                                            setCourseContentData(updatedData);
                                        }}
                                    />
                                    <BsPencil className="cursor-pointer dark:text-white text-black ml-2 text-sm md:text-base" />
                                </div>
                            )}

                            <div className='flex w-full items-center justify-between my-2'>
                                {isCollapsed[index] ? (
                                    item.title ? (
                                        <p className='font-Poppins dark:text-white text-black text-sm md:text-base truncate max-w-[60%]'>
                                            {index + 1}. {item.title}
                                        </p>
                                    ) : (
                                        <p className='font-Poppins dark:text-white text-black text-sm md:text-base truncate max-w-[60%]'>
                                            {index + 1}. Untitled Video
                                        </p>
                                    )
                                ) : (
                                    <div></div>
                                )}

                                <div className="flex items-center space-x-1 md:space-x-2">
                                    <AiOutlineDelete
                                        className={`dark:text-white text-[16px] md:text-[18px] lg:text-[20px] ${
                                            index > 0 ? "cursor-pointer hover:text-red-500" : "cursor-not-allowed opacity-50"
                                        }`}
                                        onClick={() => {
                                            if (index > 0) {
                                                const updatedData = [...courseContentData];
                                                updatedData.splice(index, 1);
                                                setCourseContentData(updatedData);
                                                const updatedCollapsed = [...isCollapsed];
                                                updatedCollapsed.splice(index, 1);
                                                setIsCollapsed(updatedCollapsed);
                                            }
                                        }}
                                    />
                                    <MdOutlineKeyboardArrowDown
                                        className='dark:text-white text-black cursor-pointer text-xl md:text-2xl transition-transform duration-300 hover:scale-110'
                                        style={{
                                            transform: isCollapsed[index]
                                                ? "rotate(180deg)"
                                                : "rotate(0deg)",
                                        }}
                                        onClick={() => handleCollapseToggle(index)}
                                    />
                                </div>
                            </div>

                            {!isCollapsed[index] && (
                                <div className='mt-4 space-y-3 md:space-y-4'>
                                    <div>
                                        <label className={`${styles.label} text-sm md:text-base`}>Video Title</label>
                                        <input
                                            type="text"
                                            placeholder="Enter video title"
                                            className={`${styles.input} text-sm md:text-base w-full p-2 md:p-3`}
                                            value={item.title}
                                            onChange={(e) => {
                                                const updatedData = [...courseContentData];
                                                updatedData[index].title = e.target.value;
                                                setCourseContentData(updatedData);
                                            }}
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className={`${styles.label} text-sm md:text-base`}>Video Description</label>
                                        <textarea
                                            placeholder="Enter video description"
                                            className={`${styles.input} text-sm md:text-base w-full p-2 md:p-3 min-h-[80px] md:min-h-[100px]`}
                                            rows={3}
                                            value={item.description}
                                            onChange={(e) => {
                                                const updatedData = [...courseContentData];
                                                updatedData[index].description = e.target.value;
                                                setCourseContentData(updatedData);
                                            }}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                        <div>
                                            <label className={`${styles.label} text-sm md:text-base`}>Video URL</label>
                                            <input
                                                type="text"
                                                placeholder="Enter video URL"
                                                className={`${styles.input} text-sm md:text-base w-full p-2 md:p-3`}
                                                value={item.videoUrl}
                                                onChange={(e) => {
                                                    const updatedData = [...courseContentData];
                                                    updatedData[index].videoUrl = e.target.value;
                                                    setCourseContentData(updatedData);
                                                }}
                                            />
                                        </div>
                                        
                                        <div>
                                            <label className={`${styles.label} text-sm md:text-base`}>Video Length</label>
                                            <input
                                                type="text"
                                                placeholder="Enter video length"
                                                className={`${styles.input} text-sm md:text-base w-full p-2 md:p-3`}
                                                value={item.videoLength}
                                                onChange={(e) => {
                                                    const updatedData = [...courseContentData];
                                                    updatedData[index].videoLength = e.target.value;
                                                    setCourseContentData(updatedData);
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Links Section */}
                                    <div className="mb-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <label className={`${styles.label} text-sm md:text-base`}>Links</label>
                                            <button
                                                type="button"
                                                className="text-blue-500 text-sm font-medium hover:text-blue-600 transition-colors"
                                                onClick={() => handleAddLink(index)}
                                            >
                                                + Add Link
                                            </button>
                                        </div>
                                        {item.links?.map((link: any, linkIndex: number) => (
                                            <div key={linkIndex} className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-3">
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        placeholder="Link title"
                                                        className={`${styles.input} text-sm md:text-base w-full p-2 md:p-3 pr-8`}
                                                        value={link.title}
                                                        onChange={(e) => {
                                                            const updatedData = [...courseContentData];
                                                            updatedData[index].links[linkIndex].title = e.target.value;
                                                            setCourseContentData(updatedData);
                                                        }}
                                                    />
                                                </div>
                                                
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        placeholder="Link URL"
                                                        className={`${styles.input} text-sm md:text-base w-full p-2 md:p-3 pr-8`}
                                                        value={link.url}
                                                        onChange={(e) => {
                                                            const updatedData = [...courseContentData];
                                                            updatedData[index].links[linkIndex].url = e.target.value;
                                                            setCourseContentData(updatedData);
                                                        }}
                                                    />
                                                    {item.links.length > 1 && (
                                                        <button
                                                            type="button"
                                                            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-red-500 hover:text-red-700 transition-colors"
                                                            onClick={() => handleRemoveLink(index, linkIndex)}
                                                        >
                                                            <AiOutlineDelete className="text-sm md:text-base" />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Suggestions Section */}
                                    <div>
                                        <label className={`${styles.label} text-sm md:text-base`}>Suggestions</label>
                                        <textarea
                                            placeholder="Enter suggestions"
                                            className={`${styles.input} text-sm md:text-base w-full p-2 md:p-3 min-h-[60px] md:min-h-[80px]`}
                                            rows={2}
                                            value={item.suggestion}
                                            onChange={(e) => {
                                                const updatedData = [...courseContentData];
                                                updatedData[index].suggestion = e.target.value;
                                                setCourseContentData(updatedData);
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
                    <div className="flex gap-3">
                        <button
                            type="button"
                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-300 text-sm md:text-base"
                            onClick={addNewSection}
                        >  
                            Add New Section
                        </button>
                        <button
                            type="button"
                            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors duration-300 text-sm md:text-base"
                            onClick={() => newContentHandler(courseContentData[courseContentData.length - 1])}
                        >  
                            Add New Content
                        </button>
                    </div>
                    
                    <div className="flex gap-3">
                        <button
                            type="button"
                            className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors duration-300 text-sm md:text-base"
                            onClick={handlePrev}
                        >  
                            Previous
                        </button>
                        <button
                            type="button"
                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-300 text-sm md:text-base"
                            onClick={handleNext}
                        >  
                            Next
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default CourseContent;