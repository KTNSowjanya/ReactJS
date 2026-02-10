import { useState } from "react";
import Comp1 from "./components/Comp1";
import Comp2 from "./components/Comp2";
const State=()=>{
    const[str,setStr]=useState(`Hello`);
    const[num1,setNum1]=useState(200);
    const[num2,setNum2]=useState(300);
    const[flag,setFlag]=useState(true);
    const[list1,setList1]=useState([100,200,300,400,500]);
    const[obj1,setObj1]=useState({frontend:`taruni`,backend:`pavani`,database:`gauri`});
    const[emps,setEmps]=useState([{eno:1,ename:'Taruni',esal:30000,eimg:""},
                                  {eno:2,ename:'Me',esal:40000,eimg:""},
                                  {eno:3,ename:'Myself',esal:50000,eimg:""},
                                  {eno:4,ename:'Unique',esal:60000,eimg:""}
                                ])
    
    return(
        <>
        <hr></hr>
        <h1>{str}</h1>
        <h1>Addition.{num1+num2}</h1>
        <h2>Subtraction.{num1-num2}</h2>
        <h3>Multiplication.{num1*num2}</h3>
        <h4>Division.{num1/num2}</h4>
        <h5>Square.{Math.sqrt(num1)}</h5>
        <hr></hr>
        {
            flag? <h1>{num1}</h1> : <h1>{num2}</h1>
        }
        {
            !flag? <h1>{num1}</h1> : <h1>{num2}</h1>
        }
        <hr></hr>
        {
            flag? <Comp1></Comp1> : <Comp2></Comp2>
        }
        {
            !flag? <Comp1></Comp1> : <Comp2></Comp2>
        }
        <hr></hr>
        {
            list1.map((element,index)=>{
                return (<h1 key={index}>{element} </h1>)
            })
        }
        <hr></hr>
        
            <h1>{obj1.frontend}...{obj1.backend}...{obj1.database}</h1>
        <table border={1}
               align="center"
               cellSpacing={10}
               cellPadding={10}>
                <thead>
                    <tr>
                        <th>eno</th>
                        <th>ename</th>
                        <th>esal(<i className="fa fa-inr"></i>)</th>
                        <th>bonus(<i className="fa fa-inr"></i>)</th>
                        <th>eimg</th>
                    </tr>
                </thead>
                <tbody>
                    {
                     emps.map((element,index)=>{
                        return(<tr key={index}>
                            <td>{element.eno}</td>
                            <td>{element.ename}</td>
                            <td>{element.esal}</td>
                            <td>{(element.esal)*0.1}</td>
                            <td>
                                <img src={element.eimg} width={50}  alt="Employee"></img>
                            </td>
                        </tr>)
                     })
                    }
                </tbody>
               </table>
               

        </>
    )
}
export default State;