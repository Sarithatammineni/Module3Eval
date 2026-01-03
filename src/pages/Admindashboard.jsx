import sidebar from "../components/Sidebar";
import RestaurantList  from "../components/RestaurantList";


function AdminDashboard (){
    return (
        <div style={{display:"flex"}}>
            <sidebar/>
            <div style={{padding:"20px",flex:1}}>
                <h2>Restaurants </h2>
                <RestaurantList isAdmin={true}/>
                </div>     
                   </div>    )
}
export default AdminDashboard;