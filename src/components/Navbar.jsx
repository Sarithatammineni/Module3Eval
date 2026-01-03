import { useEffect,useRef } from "react";

function Navbar({search,setsearch,type,settype,parking,setparking}){
    const searchref=useRef(null);
    useEffect(()=>{
        searchref.current.focus();

    },[]);
    return(
        <div style={{display:"flex",gap:"10px",padding:"10px",borderBottom: "1px solid gray",}}>
            <input ref={searchref} placeholder="Search by name or address" value={search} onChange={(e)=>setsearch(e.target.value)}
            />
            <select value={ype} onChange={(e)=>settype(e.target.value)}>
                <option value=" ">All Types</option>
                <option value="Rajasthani">Rajasthani</option>
                <option value="Gujarati">Gujarati</option>
                <option value="Mughlai">Mughlai</option>
                <option value="Jain">Jain</option>
                <option value="Thai">Thai</option>
                <option value="North Indian">North Indian</option>
                <option value="South Indian">South Indian</option>
            </select>
            <select value={parking} onChange={(e)=>setparking(e.target.value)}>
                <option value= " ">All Parking</option>
                <option value="true">Parking Available</option>
                <option value="false">No Parking</option>

            </select>
            
        </div>
    )
}
export default Navbar;
