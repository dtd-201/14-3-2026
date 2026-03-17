import axios from "axios";
const accessToken = localStorage.getItem("accessToken");
const api = axios.create({
    baseURL: "http://103.166.183.82:4040/api/v1",
    headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer${accessToken}`, // dung de xac thuc nguoi dung sever can biet la ai trc khi cho phep truy cap du lieu
  }
})

export default api;