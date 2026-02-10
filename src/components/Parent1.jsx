import Child1 from "./Child1";
const Parent1 = () => {
  return (
    <>
      <Child1
        str={"HELLO ME I"}
        num={100}
        list1={[10, 20, 30, 40, 50]}
        obj1={"hello"}
        obj2={{ frontend: "HTML", backend: "python" }}
        list2={[
                {"tid":111,"tname":`a`,"tsal":1000},
                {"tid":112,"tname":`b`,"tsal":2000},
                {"tid":113,"tname":`c`,"tsal":3000},
                {"tid":114,"tname":`d`,"tsal":4000}

        ]}
      >
      </Child1>
    </>
  );
};

export default Parent1;
/*
date-7-2-26
👉Parent1 is sending different types of data to Child1 using props.
👉 Child1 is receiving that data and displaying it on the screen.
*/