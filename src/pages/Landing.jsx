import Card from "../Components/Card";
import Header from "../Components/Header";
import TodoContainer from "../Components/TodoContainer";
import { useLocation } from "react-router-dom"




function Landing() {

    const data = useLocation()

  return (
    <div className="bg-black p-16">
      <div className="bg-[#EFEFEF] p-10 border rounded-md ">
        {/* Header*/}
         <Header name={data.state.user}/>
         {/* Card*/}
         <div className="flex justify-between gap-7 my-5 flex-wrap">
           <Card bgcolor={"#8272DA"} title={"25"} subtitle={"Chennai"}/>
           <Card bgcolor={"#FD6663"} title={"March"} subtitle={"09.56.55"}/>
           <Card bgcolor={"#FCA201"} title={"Built"} subtitle={"Using React"}/>
           </div>
           {/* TodoConatiner*/}
          <TodoContainer/>
       </div>
   </div>
  );
}

export default Landing;

