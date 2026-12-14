import type { PhotoType } from "../Types/Type"
import PhotoCard from "./PhotoCard";

export interface PhotoProps {
    photo: PhotoType
}

export default function Photo({ photo }: PhotoProps) {
    console.log(photo);
    return (
        <div>
            <PhotoCard photo={photo}/>
        </div>
    )

}

