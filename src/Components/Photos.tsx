import { use } from "react"
import type { PhotoType } from "../Types/Type";
import Photo from "./Photo";

export interface PhotosProps {
    photosPromise: Promise<PhotoType[]>
}

export default function Photos({ photosPromise }: PhotosProps) {
    const photos = use(photosPromise);
    console.log(photos);
    return (
<div>
    <h1 className="text-4xl text-center bg-blue-400 mt-5">Photos</h1>
    <div className="grid grid-cols-4 gap-4">
        {
            photos.map(photo=> <Photo photo={photo}/>)
        }
    </div>
</div>





    )
}