import { useState } from "react";
import Child2 from "./Child2";
const Parent2=()=>{
    const[num,setNum]=useState(100);
    const[strs,setStr]=useState(`hello myself _____ u `);
    const[flag,setFlag]=useState(true);
    const[list1,setList]=useState([10,20,30,40,50,60]);
    const[obj1,setObj1]=useState({frontend:"React",backend:"python",database:"sql"});
    const[list2,setObj2]=useState([{'eid':1,'ename':`a`,'eimg':"https://share.google/QRjECXE3n2Z7GjEIL"},
                                  {'eid':2,'ename':`b`,'eimg':"https://share.google/EliX1WMQbs7s8DifI"},
                                  {'eid':4,'ename':`d`,'eimg':"https://share.google/5OkVL9XkoeaB3PKiS"},
                                  {'eid':5,'ename':`e`,'eimg':"https://share.google/FuI2m5ZBZMcpAt2pb"},
                                  {'eid':6,'ename':`f`,'eimg':"https://share.google/B0IvjmhxCOgc3WsSS"}
                                  ])
                             return(
                            <>
                               <Child2 num={num} strs={strs} boolean={flag} list1={list1} obj1={obj1} list2={list2}>
                               </Child2> 
                            </>

                                   )
    
    
        }
        export default Parent2;
   