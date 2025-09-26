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
            <div className="flex flex-col justify-center items-center mx-14">
                <div className="pt-10 flex justify-center gap-4 flex-wrap">
                    <button onClick={() => setMovieList(movies)} type="button" className="btn btn-outline-primary">All</button>
                    <button onClick={() => filterByCategory("Action")} type="button" className="btn btn-outline-secondary">Action</button>
                    <button onClick={() => filterByCategory("Thriller")} type="button" className="btn btn-outline-success">Thriller</button>
                    <button onClick={() => filterByCategory("Animation")} type="button" className="btn btn-outline-danger">Animation</button>
                    <button onClick={() => filterByCategory("Horror")} type="button" className="btn btn-outline-warning">Horror</button>
                    <button onClick={() => filterByCategory("Drama")} type="button" className="btn btn-outline-info">Drama</button>
                    <button onClick={() => filterByCategory("Sci-Fi")} type="button" className="btn btn-outline-dark">Sci-Fi</button>
                </div>
                <div className="flex justify-center items-center flex-wrap mt-10 gap-20">
                    {movieList.map((data) => (
                        <div key={data.id} className="max-w-[250px] text-center">
                            <div className="" >
                                <img src={data.poster_path} alt="" className="w-[250px] h-[300px] rounded-lg border-2 border-amber-300 mb-8 object-cover transform transition duration-700 ease hover:scale-110 hover:translate-z-50" />
                                <h5>{data.title}</h5>
                                <p>{data.release_date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}