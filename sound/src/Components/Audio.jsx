import { useState,useEffect,useRef } from "react";

export default function Audio(){

    const audioRef=useRef(null);

    function setVolume(value){
        if(audioRef.current){
            audioRef.current.volume=Math.max(0,Math.min(1,value));
        }
    }

    return(
        <>
            <audio src="song.mp3"
            ref={audioRef}
            controls
            autoPlay
            loop

            ></audio>
        </>
    )
}