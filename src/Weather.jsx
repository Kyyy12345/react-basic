import { useEffect, useState } from "react"

const Weather = () => {
    const [temp, setTemp] = useState(0)
    const [place, setPlace] = useState("")
    const [icon, setIcon] = useState("")

    useEffect(() => {
        navigator.geolocation.getCurrentPosition((pos) => {
            const lat = pos.coords.latitude
            const lng = pos.coords.longitude

            const get = async (lat, lng) => {
                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=6edee3c2aa182bc44d18ccb204c98a31`
                const res = await fetch(url)
                const data = await res.json()
                const place = data.name
                const temp = data.main.temp
                const icon = data.weather[0].icon
                setPlace(place)
                setTemp(temp)
                setIcon(`https://openweathermap.org/img/wn/${icon}@2x.png`)
            }
            get(lat, lng)
        })
    }, [])

    return (
        <>
            <h1>{temp}</h1>
            <h1>{place}</h1>
            <img src={icon}></img>
        </>
    )
}

export default Weather