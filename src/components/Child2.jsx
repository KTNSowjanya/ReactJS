import Comp1 from "./Comp1";
import Comp2 from "./Comp2";

const Child2=(props)=>{
    return(
        <>
        <h1>{props.num}</h1>
        <h1>{props.strs}</h1>
        <h1>{props.obj1.frontend}...{props.obj1.backend}...{props.obj1.database}</h1>
         {props.flag? <Comp1></Comp1> :<Comp2></Comp2>} 
         {!props.flag? <Comp1></Comp1> :<Comp2></Comp2>}
         {
            props.list1.map((element,index)=>{
                return (<h1 key={index}>{element} </h1>)

    


        </>
    )
}
export default Child2;