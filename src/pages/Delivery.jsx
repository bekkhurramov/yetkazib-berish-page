import React from "react";
import { deliveries } from '../data/data.js';
import {useState} from "react";

export default function Delivery() {
    const [data ,setData] = useState("");
    const [status,setStatus] = useState("all");
    const res = deliveries.filter((search) => {

        if (status === "id") {
            return search.id.toString().includes(data);
        }

        if (status === "jonatuvchi") {
            return search.jonatuvchi.toLowerCase().includes(data.toLowerCase());
        }

        if (status === "person") {
            return search.qabul_qiluvchi.toLowerCase().includes(data.toLowerCase());
        }

        if (status === "all") {
            return (
                search.id.toString().includes(data) ||
                search.jonatuvchi.toLowerCase().includes(data.toLowerCase()) ||
                search.qabul_qiluvchi.toLowerCase().includes(data.toLowerCase())
            );
        }

    });
    function searchdelivers(e){
        setData(e.target.value);
    }

    function filterStatus(e){
        setStatus(e.target.value);
    }

    const getStatusStyle = (status) => {
        if (status === "Yetkazilgan") {
            return "bg-[#ECFDF5] text-[#059669]";
        } else if (status === "Yo'lda") {
            return "bg-[#EFF6FF] text-[#2563EB]";
        } else if (status === "Bekor qilingan") {
            return "bg-[#FEF2F2] text-[#DC2626]";
        } else if (status === "Tayyorlanmoqda") {
            return "bg-[#FFFBEB] text-[#D97706]";
        } else {
            return "bg-gray-100 text-gray-500";
        }
    };

    return (
        <div className="bg-[#F6F6F8] px-[32px] pb-[20px] max-w-[1300px]">
            <p className="font-bold text-[30px] text-[#111827] mt-[32px]">Yetkazib berish</p>
            <div className="flex gap-[341px]">
                <div>
                    <p className="font-normal text-[16px] text-[#6B7280]">
                        Barcha mahsulot yetkazib berishlarini kuzatib boring.
                    </p>
                </div>
                <div className="flex gap-[11px] mt-[-18px]">
                    <div className="flex gap-[11px]">
                        <div className="relative flex items-center">
                            <select className="appearance-none bg-transparent pr-[40px] pl-[20px] py-[10px] text-[14px] font-bold outline-none cursor-pointer z-10">
                                <option>Oxirgi 30 kun</option>
                                <option>Oxirgi 7 kun</option>
                                <option>Bugun</option>
                            </select>
                            <img
                                src="/Vector.svg"
                                alt="vector"
                                className="absolute right-[20px] pointer-events-none w-[10px]"
                            />
                            <img className="absolute ml-[-7px]" src="/icon.svg" alt=""/>
                        </div>
                    </div>
                    <div>
                        <div className="flex gap-[10px] py-[10px] px-[20px] hover:cursor-not-allowed items-center hover:bg-blue-800 bg-[#135BEC] rounded-[8px]">
                            <img src="/plus.svg" alt="vector"/>
                            <p className="font-bold text-[14px] text-white">Yangi yetkazib be…</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex gap-[24px] mt-[32px]">
                <div className="bg-[#FFFF] pl-[25px] pt-[25px] pb-[25px] w-[262px] rounded-[12px]">
                    <div className="flex gap-[16px]">
                        <img src="/truck_one.svg" alt="truck one" />
                        <div>
                            <p className="font-normal text-[14px] text-[#6B7280] w-[100px]">Barcha yetkazib berishlar</p>
                            <p className="text-[#111827] text-[24px] font-bold">1,420</p>
                        </div>
                    </div>
                    <div className="flex gap-[7px] mt-[18px]">
                        <div className="flex gap-[6px]">
                            <img className="w-[10px]" src="/icon_one.svg" alt=" " />
                            <p className="font-medium text-[14px] text-[#16A34A]">5.2%</p>
                        </div>
                        <p className="text-[#6B7280] text-[14px] font-medium">o'tgan oyga nisbatan</p>
                    </div>
                </div>

                <div className="bg-[#FFFF] pl-[25px] pt-[25px] pb-[25px] w-[262px] rounded-[12px]">
                    <div className="flex gap-[16px]">
                        <img src="/icon_two.svg" alt="icon" />
                        <div>
                            <p className="font-normal text-[14px] text-[#6B7280] w-[100px]">Jarayonda</p>
                            <p className="text-[#111827] text-[24px] font-bold">85</p>
                        </div>
                    </div>
                    <div className="flex gap-[7px] mt-[18px]">
                        <div className="flex gap-[6px]">
                            <img className="w-[10px]" src="/icon_one.svg" alt=" " />
                            <p className="font-medium text-[14px] text-[#16A34A]">3</p>
                        </div>
                        <p className="text-[#6B7280] text-[14px] font-medium">bugun qo'shilgan</p>
                    </div>
                </div>

                <div className="bg-[#FFFF] pl-[25px] pt-[25px] pb-[25px] w-[262px] rounded-[12px]">
                    <div className="flex gap-[16px]">
                        <img src="/icon_three.svg" alt="icon" />
                        <div>
                            <p className="font-normal text-[14px] text-[#6B7280] w-[100px]">Yetkazilgan</p>
                            <p className="text-[#111827] text-[24px] font-bold">1,289</p>
                        </div>
                    </div>
                    <div className="flex gap-[7px] mt-[18px]">
                        <div className="flex gap-[6px]">
                            <img className="w-[10px]" src="/icon_one.svg" alt=" " />
                            <p className="font-medium text-[14px] text-[#16A34A]">8.2%</p>
                        </div>
                        <p className="text-[#6B7280] text-[14px] font-medium">o'tgan oyga nisbatan</p>
                    </div>
                </div>

                <div className="bg-[#FFFF] pl-[25px] pt-[25px] pb-[25px] w-[262px] rounded-[12px]">
                    <div className="flex gap-[16px]">
                        <img src="/exit.svg" alt="exit" />
                        <div>
                            <p className="font-normal text-[14px] text-[#6B7280] w-[100px]">Bekor qilingan</p>
                            <p className="text-[#111827] text-[24px] font-bold">46</p>
                        </div>
                    </div>
                    <div className="flex gap-[7px] mt-[18px]">
                        <div className="flex gap-[6px]">
                            <img className="w-[10px]" src="/Icon(15).svg" alt=" " />
                            <p className="font-medium text-[14px] text-[#DC2626]">-1.5%</p>
                        </div>
                        <p className="text-[#6B7280] text-[14px] font-medium">o'tgan oyga nisbatan</p>
                    </div>
                </div>
            </div>

            <div className="bg-[#FFFFFF] p-[25px] rounded-[12px] mt-[32px]">
                <p className="text-[#111827] text-[20px] font-bold">Barcha yetkazib berishlar</p>

                <div className="flex gap-[16px] mt-[24px] mb-[24px]">
                    <div className="relative flex-1">
                        <img className="absolute mt-[12px] ml-[12px]" src="/search.svg" alt="search" />
                        <input onChange={searchdelivers}
                               className="w-full py-[11px] pl-[41px] pr-[20px] text-[16px] font-normal border-[#D1D5DB] rounded-[8px] outline-none text-black border"
                               type="text"
                               placeholder="ID, diler, do'kon qidirish...."
                        />
                    </div>
                    <select
                        onChange={filterStatus}
                        className="py-[10px] px-[20px] border border-[#D1D5DB] rounded-[8px] items-center outline-none">
                        <option value="all">Filter</option>
                        <option value="id">id</option>
                        <option value="jonatuvchi">name</option>
                        <option value="person">person</option>
                    </select>
                    <button className="hover:cursor-not-allowed py-[9px] px-[15px] flex gap-[8px] border border-[#D1D5DB] rounded-[8px] items-center">
                        <img src="/topkursatkich.svg" alt="" /> Saralash
                    </button>
                </div>

                <div className="grid grid-cols-7 gap-4 border-b border-[#F3F4F6] pb-[12px] px-[10px]">
                    <p className="text-[#6B7280] text-[12px] font-semibold">YETKAZIB BERISH ID</p>
                    <p className="text-[#6B7280] text-[12px] font-semibold">SANA</p>
                    <p className="text-[#6B7280] text-[12px] font-semibold">JO'NATUVCHI</p>
                    <p className="text-[#6B7280] text-[12px] font-semibold">QABUL QILUVCHI</p>
                    <p className="text-[#6B7280] text-[12px] font-semibold">MAHSULOTLAR</p>
                    <p className="text-[#6B7280] text-[12px] font-semibold">MIQDORI</p>
                    <p className="text-[#6B7280] text-[12px] font-semibold">STATUS</p>
                </div>

                <div className="mt-[10px] max-h-[380px] overflow-y-auto no-scrollbar">
                    {res.map((item) => (
                        <div key={item.id} className="grid grid-cols-7 gap-4 py-[14px] px-[10px] items-center border-b border-[#D1D5DB] hover:bg-gray-50">
                            <p className="text-[#374151] text-[14px] font-medium">{item.id}</p>
                            <p className="text-[#6B7280] text-[14px]">{item.sana}</p>
                            <p className="text-[#111827] text-[14px] font-semibold">{item.jonatuvchi}</p>
                            <p className="text-[#6B7280] text-[14px]">{item.qabul_qiluvchi}</p>
                            <p className="text-[#6B7280] text-[14px] truncate" title={item.mahsulotlar}>{item.mahsulotlar}</p>
                            <p className="text-[#111827] text-[14px] font-bold ml-[10px]">{item.miqdori}</p>
                            <div>
                                <div className={`inline-block px-[10px] py-[4px] rounded-full ${getStatusStyle(item.status)}`}>
                                    <p className="text-[12px] font-medium mr-[15px]">{item.status}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
