"use client"
import React, { useState } from 'react'
import CourseInformation from './CourseInformation'
import CourseOptions from "./CourseOptions"
import CourseData from "./CourseData"
import CourseContent from "./CourseContent"
import CoursePreview from "./CoursePreview"

const CreateCourse = () => {
    const [active, setActive] = useState(0);
    const [courseInfo, setCourseInfo] = useState({
        name: "",
        description: "",
        price: "",
        estimatedPrice: "",
        tags: "",
        level: "",
        demoUrl: "",
        thumbnail: "",
    })

    const [benefits, setBenefits] = useState([{title: ""}]);
    const [prerequisites, setPrerequisites] = useState([{title: ""}]);
    const [courseContentData, setCourseContentData] = useState([
        {
            videoUrl: "",
            title: "",
            description: "",
            videoSection: "Untitled Section",
            videoLength: "",
            links: [
                {
                    title: "",
                    url: ""
                }
            ],
            suggestion: ""
        },
    ]);

    const [courseData, setCourseData] = useState({})

    const handleSubmit = async () => {
        // Format benefits array
        const formattedBenefits = benefits.map((benefit) => ({ title: benefit.title }));
        
        // Format prerequisites array
        const formattedPrerequisites = prerequisites.map((prerequisite) => ({ title: prerequisite.title }));
        
        // Format course content array - Fixed variable names
        const formattedCourseContentData = courseContentData.map((courseContent) => ({
            videoUrl: courseContent.videoUrl,
            title: courseContent.title,
            description: courseContent.description,
            videoSection: courseContent.videoSection,
            videoLength: courseContent.videoLength,
            links: courseContent.links.map((link) => ({
                title: link.title,
                url: link.url,
            })),
            suggestion: courseContent.suggestion,
        }));

        // Prepare our data object - Fixed property assignments
        const data = {
            name: courseInfo.name,
            description: courseInfo.description,
            price: courseInfo.price, // Fixed: was courseInfo.description
            estimatedPrice: courseInfo.estimatedPrice,
            tags: courseInfo.tags,
            thumbnail: courseInfo.thumbnail,
            level: courseInfo.level, // Fixed: was courseInfo.demoUrl
            demoUrl: courseInfo.demoUrl, // Added missing demoUrl
            totalVideos: courseContentData.length,
            benefits: formattedBenefits,
            prerequisites: formattedPrerequisites,
            courseContent: formattedCourseContentData,
        };

        setCourseData(data);
        console.log("Course Data:", data);
    };

    const handleCourseSubmit = () => {
        handleSubmit();
    };


    const handleCourseCreate = async (e:any) => {
        const data = courseData;
    }

    return (
        <div className='w-full min-h-screen flex flex-col lg:flex-row'>
            {/* Main Content */}
            <div className='w-full lg:w-[80%] px-4 lg:px-0'>
                {
                    active === 0 && (
                        <CourseInformation 
                            courseInfo={courseInfo}
                            setCourseInfo={setCourseInfo}
                            active={active}
                            setActive={setActive}
                        />
                    )
                }
                {
                    active === 1 && (
                        <CourseData 
                            benefits={benefits}
                            setBenefits={setBenefits}
                            prerequisites={prerequisites}
                            setPrerequisites={setPrerequisites}
                            active={active}
                            setActive={setActive}
                        />
                    )
                }
                {
                    active === 2 && (
                        <CourseContent 
                            active={active}
                            setActive={setActive}
                            courseContentData={courseContentData}
                            setCourseContentData={setCourseContentData}
                            handleSubmit={handleCourseSubmit}
                        />
                    )
                }
                {
                    active === 3 && (
                        <CoursePreview 
                            active={active}
                            setActive={setActive}
                            courseData={courseData}
                            handleCourseCreate={handleCourseCreate}
                        />
                    )
                }
            </div>

            {/* Sidebar - Course Options */}
            <div className='w-full lg:w-[20%] mt-8 lg:mt-[100px] lg:h-screen lg:fixed lg:top-18 lg:right-0 bg-white lg:bg-transparent border-t lg:border-t-0 pt-4 lg:pt-0'>
                <div className='lg:pr-4'>
                    <CourseOptions active={active} setActive={setActive} />
                </div>
            </div>
        </div>
    )
}

export default CreateCourse