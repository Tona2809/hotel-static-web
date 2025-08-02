import { Hotel } from "models/hotel";
import { ListResponse } from "types";
import axios from "axios";
import { HOTEL } from "./baseURL";
import { Resource } from "types/Resource";
const hotelService = {
  getHotelById: async (placeId: string): Promise<Resource<Hotel>> => {
    const response = await axios.get<Resource<Hotel>>(`${HOTEL}/${placeId}`);
    return response.data;
  }
};
export default hotelService;