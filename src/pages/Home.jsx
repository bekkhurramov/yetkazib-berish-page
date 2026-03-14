import Siedibar from "../components/Siedibar.jsx";
import Delivery from "../pages/Delivery.jsx";
export default function Home(){
    return (
        <>
            <div className="flex gap-[30px] mt-[20px] bg-[#F6F6F8]">
                <Siedibar/>
                <Delivery/>
            </div>
        </>
    )
}