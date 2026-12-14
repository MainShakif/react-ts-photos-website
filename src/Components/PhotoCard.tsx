import type { PhotoType } from "../Types/Type"

export interface PhotoCardProps {
    photo: PhotoType
}

export default function PhotoCard({ photo }: PhotoCardProps) {

    return (
        <div className="border-2 border-amber-400 m-4 p-5 rounded-xl space-y-4">
            
            <h2>Photo: {photo.title}</h2>
            <img className="w-50 rounded-xl" src={photo.url} alt="" />
            <button>Selected</button>
        </div>
    )
}