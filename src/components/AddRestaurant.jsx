import { usestate } from "react";
function AddRestaurantform(){
    const [restaurant,setrestaurant ]=usestate({
        restaurantID:" ",
        restauranName:" ",
        address:" ",
        type:" ",
        parkingLot:" ",
        image:" ",
    })
    const handleChange =(e) =>{
        const{name, value, type,checked}=e.target;
        setrestaurant({
            ...restaurant,
            [name]:type==="checkbox"? checked:value,

        })
        const handleSubmit =(e)=>{
            e.preventDefault();
            const existing =JSON.parse(localStorage.getItem("restaurants")) || [];

            const newRestaurant ={

                restaurantID:Date.now(),
                ...restaurant,
            }
            localStorage.setItem("restaurants",
                JSON.stringify([...existing ,newRestaurant])

            );
            alert("Resaurant Added Successfully");
            setrestaurant({
                restaurantID:" ",
                restauranName:" ",
                address:" ",
                type:" ",
                parkingLot:false,
                image:" ",

            });
        };
        return(
            <form onSubmit ={handleSubmit}>
                <input name="restaurantID"
                placeholder="restaurantID" value={restaurant.restaurantID} onChange={handleChange} required />
                <br/><br/>
                <input name="restaurantName"
                placeholder="restaurantName" value={restaurant.restauranName} onChange={handleChange} required />
                <br/><br/>
                <input name="address"palceholder = "Address" value ={restaurant.address} onChange={handleChange} required />
                 <br/> <br/>
                 <input name="type" palceholder="Type(Rajasthani,SouthIndian,NorthIndian,Gujarati,Mughlai,Jain,Thai)" value={restaurant.type} onChange={handleChange} require />
                 <br/> <br/>
                 <label>
                    <input type="checkbox" name="parkinglot" checked={restaurant.parkingLot} onChange={handleChange}/>
                    Parking Available
                 </label>
                 <br/><br/>
                 <input name="image" placeholder="https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
                   value={restaurant.image}  onChange={handleChange}required />
                 <br/><br/>
                 <button type="submit">Add Restaurant</button>

            </form>
        )
    }
}
export default AddRestaurantform;
