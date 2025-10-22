import axios from "./axios";

export const getAllFacility = async (restAreaId) => { 
  try {
    const response = await axios.get(`/facility/lists/${restAreaId}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch rest area facilities:', error);
    throw error; 
  }
};