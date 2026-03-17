import { useQuery } from "@tanstack/react-query";
import api from "../services/api";



function useUser() {
    const getUser = async () => {
        const res = await api.get("/user/info/me");
        return res.data;
    };
    return useQuery({
        queryKey: ["user"],
        queryFn: getUser
    });
}

export default useUser;