import AddRestaurantform from "./AddRestaurant";

function Sidebar(){
    return(
        <div style={{ width:"300px",
            padding:"20px",borderRight:"1px solid gray",

        }}
        >
            <h3>Add Restaurant</h3>
            <AddRestaurantform/>

        </div>
    )
}
export default Sidebar;