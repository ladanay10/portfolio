import type { AppProject } from "@/types/project";

export const driveMate = {
  name: "DriveMate",
  label: "App screens",
  accent: "#4662d5",
  summary:
    "Trip tracking for Tesla drivers. I worked on the React Native app, the NestJS backend, the admin dashboard and the marketing site.",
  tech: ["React Native", "NestJS", "Azure SQL", "Tesla Fleet API", "react-native-maps", "WebSocket", "In-app purchases"],
  /**
   * The app's screens as stops on a route. With two screens, the second one opens
   * from the point that was tapped on the first (percent of the screen).
   */
  stops: [
    {
      title: "Connect the car",
      text: "A new driver starts with one button. Once Tesla is connected, home shows the car, its battery and the latest trips.",
      screens: [
        { src: "/drivemate/connect.webp", alt: "Home screen of a new driver with a Connect Tesla button" },
        { src: "/drivemate/home.webp", alt: "Home screen with a parked Model Y at 80 percent and a list of latest trips" },
      ],
      tap: [50, 66],
    },
    {
      title: "Allow location",
      text: "Tracking needs location access. If the driver skips it, the app says so and still lets them enter both addresses.",
      screens: [
        { src: "/drivemate/location.webp", alt: "Dialog asking for location access, with Enable and Skip for now" },
        { src: "/drivemate/no-location.webp", alt: "Address search with a notice that location is unavailable" },
      ],
      tap: [50, 64],
    },
    {
      title: "Drive",
      text: "The map follows the car, with battery, mileage and climate under it.",
      screens: [{ src: "/drivemate/driving.webp", alt: "Dark map of Stockholm with the car's position, battery, mileage and climate" }],
    },
    {
      title: "Add a trip by hand",
      text: "Start and destination come from the current location, saved places or search.",
      screens: [
        { src: "/drivemate/search.webp", alt: "Address search with current location and saved places" },
        { src: "/drivemate/start-set.webp", alt: "Address search with the start point filled in" },
      ],
      tap: [50, 34],
    },
    {
      title: "Save the route",
      text: "The app draws the route, the driver marks it personal or business, and it goes into the trip log.",
      screens: [{ src: "/drivemate/route.webp", alt: "Route between two addresses with a personal or business switch and a Register trip button" }],
    },
  ],
  features: [
    { name: "Trip log and export", text: "Filters by car, category and date. The filtered list exports to PDF, CSV or XML." },
    { name: "Tesla connection", text: "OAuth2 with PKCE inside the app, readable permissions, silent token refresh." },
    {
      name: "Pro subscription",
      text: "Native iOS and Android purchases. The backend validates receipts and follows renewals through webhooks and daily checks.",
    },
    { name: "Support chat", text: "Real-time messages over WebSocket, with threads, unread counts, images and files." },
  ],
} as const satisfies AppProject;
