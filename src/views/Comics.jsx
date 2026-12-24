import { useState,useEffect } from "react"
const [comics,setComics] = useState([])

const Comics = ()=> {

 const fetchingComics = async () =>{
    const response = await fetch("https://marvel.emreparker.com/v1/series/1987/issues?limit=10", {method: "GET"})

    if (response.ok){
        const data = await response.json()
        setComics(data.items)
    }
    else{
        alert("Hubo un error al consultar la API")
    }


 }

     useEffect(()=>{
    fetchingComics()
    },[])

    return(
        <>
            <h1>
                Probando Comics
            </h1>
        </>


    )
}

export {Comics}