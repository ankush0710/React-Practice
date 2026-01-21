import React, {user} from 'react';

let Myfunc = (props) => {
    console.log(props);
    const {user} = props;    //destructuring of object
    return(
        <>
           <h1 className="text-5xl text-red-400 text-center bg-gray-300 py-3">{user.employees.map((emp)=>{
            return(<p>I am {emp.Name}</p>)
           })}</h1>
           {/* <h3 className="text-2xl text-red-400 text-center bg-gray-300 py-3">I live in {user.city}</h3> */}
        </>
    )
}

export default Myfunc;