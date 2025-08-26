import React ,{useState} from 'react'

const Video = () => {
    const[videoUrl,setVideoUrl] = useState(null);
    const handleVideoChange=(e)=>{
        const file=e.target.files[0];
        const videoUrl =URL.createObjectURL(file);
        setVideoUrl(videoUrl);
        
    }
  return (
    <div>
        <center>
            <input type="file" accept="video/" onChange={handleVideoChange}></input>
            <video width="400" height="400" controls>
                <source src={videoUrl} type="video/mp4"/>
            </video>
        </center>
    </div>
  )
}

export default Video