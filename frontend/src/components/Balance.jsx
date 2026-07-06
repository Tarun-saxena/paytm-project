import { useEffect, useState } from "react";
import axios from "axios";

export default function Balance() {
    const [balance, setBalance] = useState();
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function getBalance() {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/account/balance`,{
                    headers:{
                        authorization:`Bearer ${localStorage.getItem("token")}`,
                    }
                });
                setBalance(response.data.balance);
                
            } catch (e) {
                console.error(e);

            }finally{
                setLoading(false);
            }

        };
        
    getBalance();
    }, []);


    return (
        <div className="w-full h-12  flex justify-left items-center h-20">
            <div className="px-2 font-bold">
                Your Balance:  {loading ? "loading ..." :  balance }
            </div>
        </div>
    );
}