import axios from "axios";
//maka ilay api any aminy php
export default axios.create({
  baseURL: "http://localhost/innov2/backContactManager/api/"
});

