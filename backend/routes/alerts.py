
import requests
from fastapi import APIRouter, HTTPException, Query

router = APIRouter()

CITIES = {
    "Delhi": {"latitude": 28.6139, "longitude": 77.2090},
    "Mumbai": {"latitude": 19.0760, "longitude": 72.8777},
    "Bengaluru": {"latitude": 12.9716, "longitude": 77.5946},
    "Chennai": {"latitude": 13.0827, "longitude": 80.2707},
    "Kolkata": {"latitude": 22.5726, "longitude": 88.3639},
    "Hyderabad": {"latitude": 17.3850, "longitude": 78.4867},
    "Pune": {"latitude": 18.5204, "longitude": 73.8567},
    "Lucknow": {"latitude": 26.8467, "longitude": 80.9462}
}


def get_weather_description(code):
    descriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snowfall",
        73: "Moderate snowfall",
        75: "Heavy snowfall",
        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Thunderstorm with heavy hail"
    }
    return descriptions.get(code, "Other weather conditions")


@router.get("/alerts")
def get_alerts(city: str = Query(default="Delhi")):
    if city not in CITIES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported city. Please select a supported city."
        )

    try:
        response = requests.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                **CITIES[city],
                "current": (
                    "temperature_2m,relative_humidity_2m,"
                    "precipitation,weather_code,wind_speed_10m"
                ),
                "timezone": "Asia/Kolkata"
            },
            timeout=10
        )

        response.raise_for_status()
        data = response.json()
        current = data["current"]

        weather_code = current["weather_code"]
        wind_speed = current["wind_speed_10m"]
        precipitation = current["precipitation"]

        description = get_weather_description(weather_code)

        if (
            weather_code in [95, 96, 99]
            or wind_speed >= 50
            or precipitation >= 10
        ):
            severity = "Monitor"
            message = (
                f"{description}. Monitor local weather updates "
                "and follow official advisories."
            )
        else:
            severity = "Informational"
            message = (
                f"{description}. No threshold in this demo's "
                "weather indicator has been triggered."
            )

        return [{
            "title": f"Weather Update - {city}",
            "message": message,
            "location": city,
            "severity": severity,
            "temperature": current["temperature_2m"],
            "humidity": current["relative_humidity_2m"],
            "wind_speed": wind_speed,
            "precipitation": precipitation,
            "weather_condition": description,
            "updated_at": current["time"],
            "source": "Open-Meteo"
        }]

    except requests.RequestException:
        raise HTTPException(
            status_code=502,
            detail="Unable to fetch live weather data."
        )
    except (KeyError, ValueError, TypeError):
        raise HTTPException(
            status_code=502,
            detail="Invalid weather data received from the API."
        )
