import React from "react";

interface Rover {
    id: number;
    name: string;
    landing_date: string;
    launch_date: string;
    status: string;
    total_photos: number;
}

export default function RoverCard({ rover }: {rover: Rover}) {
    console.log(rover);
    return(
        <div>
            <h2>{rover.name}</h2>
            <p>Status: {rover.status}</p>
            <p>Landing Date: {rover.landing_date}</p>
            <p>Launch Date: {rover.launch_date}</p>
            <p>Total Photos: {rover.total_photos}</p>
        </div>
    );
}