import React, {Component} from 'react';
import Myfunc from './Display';

class App extends Component{
    state = {
        firstName : "Ankush",
        lastName : "Kurvey",
        city : "Hyderabad",
        employees : [
        {
            id : 1,
            Name: "Dev"
        },
    {
      id: 2,
      Name: "Harish"
    }]
    };

    render(){
        return(

            // here we write jsx whhich is reffering to app 
            //user -> prop, {this.state} -> value
            <div>
                <Myfunc user = {this.state}/>
            </div>
        );
    }
}

export default App;



// 1st letter should be capital of jsx Component name -> rule of jsx.
//we generally keep filename and component name same.
// render(){} -> whatever we mentioned inside render that will display in UI.
//            -> render() is only used in class based components
// <Myfunc user = {this.state}/>  -> it is jsx syntax of calling a function which we import from Display.jsx
//                                -> it is similar to Myfunc();
//jsx element should have only one parent element (wether class based or function based component)-> rule of jsx
//inside a return we only have one parent element inside that we can put any number of child elements.

//Factories -> it is one type of function or the way of function in older version of react.
//In react 16.4 we directly write a tag instead of function.