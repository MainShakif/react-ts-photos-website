import { Suspense } from "react";
import Photos from "./Components/Photos";
import type { PhotoType } from "./Types/Type";


const App = () => {


const photosPromise = async():Promise<PhotoType[]> =>{

    const res = await fetch("https://jsonplaceholder.typicode.com/photos");
    const data = await res.json();
    return data;


}


return (
    <div>
      <Suspense fallback={<div>Photos loading.....</div>}>
        <Photos photosPromise={photosPromise()}/>
      </Suspense>
    </div>
  );
};

export default App;