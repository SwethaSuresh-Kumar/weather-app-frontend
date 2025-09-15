import axios from 'axios';

const API_BASE_URL = 'https://nominatim.openstreetmap.org/search?q=';

export async function fetchLocationData(location: string) {
    console.log(location+"::api");
    try {
        const response = await axios.get(`${API_BASE_URL}${location}&format=json`);
        return response.data;
    } catch (error) {
        console.error("Error fetching location data:", error);
        throw error;
    }
}