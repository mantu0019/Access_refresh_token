 import { axiosInstance } from "./config/axiosInstance";
  
 const App = () => {


   const getData = async ()=>{ 
        
    try {
      
      const response = await axiosInstance.get("/products")
            console.log("this is ui response", response.data)
 
    } catch (error) {
        console.log("some error from api calling",error)
    }

    }


   return (
    
     <>
     <div>hello shery gangs 👋</div>
      <button onClick={()=>{
           getData();
           console.log("clicked")
      }}>click me </button>
     </>
 

   )
 }
 
 export default App