import { OrbitProgress } from "react-loading-indicators";


const Shimmer = ()=>{
    console.log("entered to shimmer effect");
    // return <h1>"entere shimmer eefct"</h1> and in the below line we have used react pre defined component liberary to show case the loading effect
    return <OrbitProgress color="#32cd32" size="large" text="wait for..." textColor="" />
    
}


export default Shimmer;