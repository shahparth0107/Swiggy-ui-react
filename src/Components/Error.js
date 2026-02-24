import { useRouteError } from "react-router-dom";

const Error = ()=>{
    const err = useRouteError();
    console.log(err);
    
    return (
        
        <>
            <h2>Error page shown here </h2>
            <h1>{err.status}</h1>
        </>
    )
}

export default Error;