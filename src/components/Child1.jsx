const Child1=(props)=>{
    return(
        <>
        <hr />
        <h1> {props.str} </h1>

        <h2> {props.num} </h2>
        <hr />
        {
            props.list1.map((element,index)=>{
                return (<h1 key={index}>{element}</h1> )
            })
        }
        <hr />
        <h1>{props.obj1}</h1>
         <br />

        <h2>{props.obj2.frontend}...{props.obj2.backend}</h2>
        <table border="2">
            <thead>
                <tr>
                    <th>tid</th>
                    <th>tname</th>
                    <th>tsal</th>
                    
                </tr>
            </thead>
            <tbody>
                 {
              props.list2.map((element,index)=>{
                 return(<tr key={index}>
                 <td>{element.tid}</td>
                 <td>{element.tname}</td>
                 <td>{element.tsal}</td>
                 </tr>
         )})  
            }
            </tbody>
            <tfoot></tfoot>
           
        </table>
            


        </>  

    )   
    
}

export default Child1;