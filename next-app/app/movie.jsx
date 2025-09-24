"use client";
import { useState } from "react"
import movies from "./data"


export default function Movie() {

    const [movieList, setMovieList] = useState(movies)

    const filterByCategory = (cat) => {
        setMovieList(movies.filter((data) => data.category == cat))
    }

    return (
        <>
            <div className="pt-8 flex justify-center gap-4">
                <button onClick={()=> setMovieList(movies)} type="button" className="btn btn-outline-primary">All</button>
                <button onClick={()=> filterByCategory("Action")} type="button" className="btn btn-outline-secondary">Action</button>
                <button onClick={()=> filterByCategory("Thriller")} type="button" className="btn btn-outline-success">Thriller</button>
                <button onClick={()=> filterByCategory("Animation")} type="button" className="btn btn-outline-danger">Animation</button>
                <button onClick={()=> filterByCategory("Horror")} type="button" className="btn btn-outline-warning">Horror</button>
                <button onClick={()=> filterByCategory("Drama")} type="button" className="btn btn-outline-info">Drama</button>
                <button onClick={()=> filterByCategory("Sci-Fi")} type="button" className="btn btn-outline-dark">Sci-Fi</button>
            </div>
            <div className="flex justify-center item-center flex-wrap w-[1200px] m-[auto] mt-10">
                {movieList.map((data) => (
                    <div key={data.id} className="max-w-[250px] text-center">
                        <div className="p-[10px]" >
                            <img src={data.poster_path} alt="" className="w-[200px] h-[250px] m-[20px] border-2 rounded-lg border-amber-300 object-cover transform transition duration-700 ease hover:scale-110 hover:translate-z-50" />
                            <h5>{data.title}</h5>
                            <p>{data.release_date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}
