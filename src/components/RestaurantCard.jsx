import {useNavigate} from "react-router-dom";
function RestaurantCard({data,isAdmin}){
    const navigate=useNavigate();

    return(
        <div style={{border:"1px solid gray",padding:"10px"}}>
            <img src={data.image} alt={data.restaurantName} width="100%" height="150" />
        <h3>{data.restaurantName}</h3>

        <p><b>Address:</b>{data.address}</p>
        <p><b>Type:</b>{data.type}</p>
        <p><b>Parking:</b> {data.parkinglot ? "Available":"Not Available"}
        </p>
        {isAdmin && (<button onClick ={()=> navigate(`/admin/update/${data.restaurantID}`)}>
            Update
        </button>)}
        </div>
    )
}
export default RestaurantCard;
