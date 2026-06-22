import axios from "axios";
import {BASE_URL} from "../../utils/url";
import { getUserFromStorage } from "../../utils/getUserFromStorage";

const token = getUserFromStorage();

export const addTransactionAPI = async({    
    type, category, date, description, amount
}) => {
    const response = await axios.post(
    `${BASE_URL}/transactions/create`,
    {type, category, date, description, amount},
    {
        headers: {Authorization:  `Bearer ${token}`}
    }
    
    )
    return response.data;
};

export const listTransactionsAPI = async ({
    category, type, startData, endDate,
}) => {
    const response = await axios.get(
        `${BASE_URL}/transactions/lists`,
        {params: {category, type, startData, endDate},
         headers: {Authorization:  `Bearer ${token}`}
    }
    );
    return response.data;
};