export const MOVIES = [
    {
        id: "m1",
        title: "The Silent Sea",
        year: 2024,
        rating: "8.1",
        language: "English",
        poster: "https://picsum.photos/seed/silentsea/200/300",
        cities: [
            {
                name: "Mumbai",
                halls: [
                    { id: "h1", name: "PVR Andheri", location: "Andheri", times: ["10:00", "14:00", "18:00"] },
                    { id: "h2", name: "INOX Bandra", location: "Bandra", times: ["12:00", "16:00"] },
                ],
            },
        ],
    },
    {
        id: "m2",
        title: "Hidden Truths",
        year: 2023,
        rating: "7.5",
        language: "Hindi",
        poster: "https://picsum.photos/seed/hiddentruths/200/300",
        cities: [
            {
                name: "Delhi",
                halls: [
                    { id: "h3", name: "DT Cinema", location: "CP", times: ["11:00", "15:00"] },
                ],
            },
        ],
    },
    {
        id: "m3",
        title: "Desert Run",
        year: 2022,
        rating: "7.8",
        language: "English",
        poster: "https://picsum.photos/seed/desertrun/200/300",
        cities: [
            {
                name: "Bengaluru",
                halls: [
                    { id: "h4", name: "PVR Orion", location: "Whitefield", times: ["10:30", "13:30", "19:00"] },
                ],
            },
        ],
    },
    {
        id: "m4",
        title: "Moonlight Sonata",
        year: 2021,
        rating: "8.4",
        language: "English",
        poster: "https://picsum.photos/seed/moonlight/200/300",
        cities: [
            {
                name: "Chennai",
                halls: [
                    { id: "h5", name: "Sathyam Cinemas", location: "Nungambakkam", times: ["11:00", "16:00", "20:00"] },
                ],
            },
        ],
    },
    {
        id: "m5",
        title: "Red Horizon",
        year: 2020,
        rating: "6.9",
        language: "Hindi",
        poster: "https://picsum.photos/seed/redhorizon/200/300",
        cities: [
            {
                name: "Mumbai",
                halls: [
                    { id: "h6", name: "Eros Cinema", location: "Bandra", times: ["12:15", "17:15"] },
                    { id: "h7", name: "Carnival", location: "Versova", times: ["14:00", "19:30"] },
                ],
            },
        ],
    },
    {
        id: "m6",
        title: "Echoes",
        year: 2019,
        rating: "7.2",
        language: "Tamil",
        poster: "https://picsum.photos/seed/echoes/200/300",
        cities: [
            {
                name: "Chennai",
                halls: [
                    { id: "h8", name: "SPI Cinemas", location: "Velachery", times: ["10:00", "14:00"] },
                ],
            },
        ],
    },
    {
        id: "m7",
        title: "Last Horizon",
        year: 2018,
        rating: "7.0",
        language: "English",
        poster: "https://picsum.photos/seed/lasthorizon/200/300",
        cities: [
            {
                name: "Kolkata",
                halls: [
                    { id: "h9", name: "Miracle Cinema", location: "Park Street", times: ["13:00", "18:00"] },
                ],
            },
        ],
    },
    {
        id: "m8",
        title: "Midnight Runner",
        year: 2017,
        rating: "6.8",
        language: "Hindi",
        poster: "https://picsum.photos/seed/midnightrunner/200/300",
        cities: [
            {
                name: "Pune",
                halls: [
                    { id: "h10", name: "Inox Phoenix", location: "Viman Nagar", times: ["15:00", "20:00"] },
                ],
            },
        ],
    },
    {
        id: "m9",
        title: "Ocean's Secret",
        year: 2016,
        rating: "7.6",
        language: "English",
        poster: "https://picsum.photos/seed/oceanssecret/200/300",
        cities: [
            {
                name: "Goa",
                halls: [
                    { id: "h11", name: "Goa Cineplex", location: "Calangute", times: ["11:30", "17:30"] },
                ],
            },
        ],
    },
    {
        id: "m10",
        title: "City of Stars",
        year: 2025,
        rating: "8.6",
        language: "Hindi",
        poster: "https://picsum.photos/seed/cityofstars/200/300",
        cities: [
            {
                name: "Hyderabad",
                halls: [
                    { id: "h12", name: "Prasads IMAX", location: "Madhapur", times: ["12:00", "18:00", "21:30"] },
                ],
            },
        ],
    },
];

export const getUser = () => JSON.parse(localStorage.getItem("user"));
export const setUser = (u) => localStorage.setItem("user", JSON.stringify(u));
export const saveBooking = (b) => {
    const old = JSON.parse(localStorage.getItem("bookings")) || [];
    localStorage.setItem("bookings", JSON.stringify([...old, b]));
};
