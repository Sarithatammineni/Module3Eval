import RestaurantList  from "../components/RestaurantList";

function CustomerDashboard(){
    return(
        <div style={{padding:"20px"}}>
            <h2>Restaurants</h2>
            <RestaurantList isAdmin={false}/>
        </div>
    )
}
export default CustomerDashboard;
