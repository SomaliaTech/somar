import axios from "axios"
import { useEffect, useState } from "react"


const useFetch = (url)=> {
    const [data, setData] =useState([])
    const [loading, setLoading] =useState(false)
    const [err, setErrors] = useState(false)


useEffect(()=> {
const FeatchData= async()=> {
    try{
        setLoading(true)
        const res = await axios.get(url)
        setData(res.data)
        setLoading(false)
    }catch(err){
        console.log(err)
        setErrors(true)
        setLoading(false)
    }
}
FeatchData()
},[url])    

const refetch = async ()=> {
    try{
setLoading(true)
const res = await axios.get(url)
setData(res.data)
setLoading(false)
    }catch(err){
        setErrors(true)
        console.log(err)
    }
}
return { data,refetch, loading, err}
}

export default useFetch