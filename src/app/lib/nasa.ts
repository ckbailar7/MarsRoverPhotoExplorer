const NASA_API = "https://api.nasa.gov/mars-photos/api/v1";

const API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY || "DEMO_KEY";

export async function fetchRovers() {
    const res = await fetch(`${NASA_API}/rovers?api_key=${API_KEY}`);

    if (!res.ok) throw new Error("Failed to fetch rovers");
    return res.json();
    
}