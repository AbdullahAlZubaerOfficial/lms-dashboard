import React, { FC, useEffect, useState } from 'react'
import axios from 'axios';


interface Props {
    videoUrl: string;
    title: string;
}


const CoursePlayer:FC<Props> = ({videoUrl}) => {
    const [videoData, setVideoData] = useState({
        otp:"",
        playbackInfo:"",
    });

    useEffect(()=> {
        axios.post(`${process.env.NEXT_PUBLIC_SERVER_URI}getVdoCipherOTP`,{
            videoId:videoUrl,
        }).then((res)=> {
            setVideoData(res.data);
        })
    },[videoUrl]);


    return (
        <div style={{paddingTop:"41%"}} >
            
        </div>
    )
}

export default CoursePlayer
