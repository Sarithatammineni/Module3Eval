import { useEffect ,useState } from "react";
import RestaurantCard from "./RestaurantCard";

function RestaurantList({isAdmin,search,type,parking}){
    const[restaurants,setrestaurant]=useState([]);

    useEffect(()=>{
        const data=JSON.parse(localStorage.getItem("restaurants")) || [];
        setrestaurant(data);

    },[]);

    const filteredData=restaurants.filter((r)=>{
        const matchesSearch= r.restaurantName.toLowerCase().includes(search.toLowerCas()) || r.address.toLowerCase().includes(search.toLowerCase());
    
    const matchesType=type? r.type===type:true;
const matchesparking=parking ? r.parkinglot===(parking==="true") :true;
return matchesSearch && matchesType && matchesparking;

});

    return(
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)", gap:"20px" }}>
            {filteredData.map((item)=>(
                <RestaurantCard key={item.restaurantID} data={item} isAdmin={isAdmin}/>
            ))}
           
        </div>
    )
}   
export default RestaurantList;
