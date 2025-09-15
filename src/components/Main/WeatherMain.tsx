import { useEffect, useState } from "react";
import "./WeatherMain.css";
import { fetchLocationData } from "../../services/LocationService";

export function WeatherMain() {
  const [location, setLocation] = useState(""); // holds the searched location
  const [searchValue, setSearchValue] = useState(""); 
  const [result, setResult] = useState<any>(null); // holds the fetched location data

  const handleSearch = () => {
    setLocation(searchValue); // update location state with input value
    console.log("Searching for:", searchValue);
  };

 useEffect(() => {
    if (!location) return; // skip first render
    getLocationData(location);
  }, [location]);

  

  const getLocationData = async (location: string) => {
const formattedSearchValue = location.split(' ').join('-');
    console.log(formattedSearchValue);
    try {
      const data = await fetchLocationData(formattedSearchValue);
      setResult(data);
      console.log(result);
    } catch (error) {
      alert("Failed to fetch location data. Check console.");
    }  
}
  return (
    <>
      <main>
        <h1> How's the sky looking today? </h1>
        <div className="search-wrapper">
          <input
            type="search"
            name="city"
            id="locationSearch"
            className="search-input"
            placeholder="Search for a place..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />

          <button className="primary-btn" onClick={handleSearch}>
            Search
          </button>
        </div>
      </main>
    </>
  );
}
