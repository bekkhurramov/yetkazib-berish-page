export default function Siedibar() {
    return (
        <>
            <div className="max-w-[300px] bg-[#FFFFFF] p-[16px]">
                <div className="flex gap-[12px] mb-[35px]">
                    <img src="/admin.svg" alt="admin"/>
                    <div className="grid grid-col-1 ">
                        <p className="font-medium text-[16px]">Admin Panel</p>
                        <p className="font-normal text-[14px] text-[#6B7280]">Administrator</p>
                    </div>

                </div>
               <div className="flex gap-[12px] py-[10px] hover:cursor-not-allowed pl-[12px] pr-[49px] bg-[#FFFFFF] hover:bg-blue-300 active:bg-blue-300 rounded-[8px] hover:text-[#135BEC] mt-[5px]">
                 <div className="hover:bg-[#135BEC]">
                     <img className="hover:fill-[#135BEC]" src="/deller-profile.svg" alt="deller-profile"/>

                 </div>
                   <p className="text-[14px] font-medium">Diller profili</p>
               </div>
               <div className=" hover:cursor-not-allowed flex gap-[12px] py-[10px] pl-[12px] pr-[49px] bg-[#FFFFFF] hover:bg-blue-300 active:bg-blue-300 rounded-[8px] hover:text-[#135BEC] mt-[5px]">
                 <div className="hover:bg-[#135BEC]">
                     <img className="hover:fill-[#135BEC]" src="/bag.svg" alt="bag"/>

                 </div>
                   <p className="text-[14px] font-medium">Diller ombori</p>
               </div>
                <div className=" hover:cursor-not-allowed flex gap-[12px] py-[10px] pl-[12px] pr-[49px] bg-[#FFFFFF] hover:bg-blue-300 active:bg-blue-300 rounded-[8px] hover:text-[#135BEC] mt-[5px]">
                    <div className="hover:bg-[#135BEC]">
                        <img className="hover:fill-[#135BEC]" src="/lini.svg" alt="lini"/>

                    </div>
                    <p className="text-[14px] font-medium">Diller savdosi</p>
                </div>

                <div className="hover:cursor-not-allowed flex gap-[12px] py-[10px] pl-[12px] pr-[49px]  bg-blue-300 active:bg-blue-300 rounded-[8px] text-[#135BEC] mt-[5px]">
                    <div className="hover:bg-[#135BEC]">
                        <img className="hover:fill-[#135BEC]" src="/truck.svg" alt="truk"/>

                    </div>
                    <p className="text-[14px] font-medium w-[150px]">Yetkazib berishlari</p>
                </div>
                <div className="hover:cursor-not-allowed flex gap-[12px] py-[10px] pl-[12px] pr-[49px] bg-[#FFFFFF] hover:bg-blue-300 active:bg-blue-300 rounded-[8px] hover:text-[#135BEC] mt-[5px]">
                    <div className="hover:bg-[#135BEC]">
                        <img className="hover:fill-[#135BEC]" src="/route.svg" alt="route"/>

                    </div>
                    <p className="text-[14px] font-medium">Marshrut</p>
                </div>
                <div className="flex gap-[12px] hover:cursor-not-allowed py-[10px] pl-[12px] pr-[49px] bg-[#FFFFFF] hover:bg-blue-300 active:bg-blue-300 rounded-[8px] hover:text-[#135BEC] mt-[5px] items-center">
                    <div className="hover:bg-[#135BEC]">
                        <img className="hover:fill-[#135BEC]" src="/gps.svg" alt="gps"/>

                    </div>
                    <p className="text-[14px] font-medium w-[80px]">GPS kuzatuv</p>
                </div>
                <div className="flex gap-[12px] hover:cursor-not-allowed py-[10px] pl-[12px] pr-[49px] bg-[#FFFFFF] hover:bg-red-600 active:bg-red-600 rounded-[8px] hover:text-red-50 mt-[510px] items-center">
                    <div className="">
                        <img className="" src="/exit.svg" alt="gps"/>

                    </div>
                    <p className="text-[14px] font-medium ">Chiqish</p>
                </div>

            </div>
        </>
    )
}