import { toast } from "react-toastify"

const getStoreApp = ()=> {
    const storeApp = localStorage.getItem('installApps')
    if(storeApp){
        const storedAppData = JSON.parse(storeApp)
        return storedAppData
    }
    return []
}
// const localApp= localStorage.getItem('installApps')
// console('local storege data ', localApp)

const addToStoreDb= (id) =>{
    const storedAppData = getStoreApp()
    
    if(storedAppData.includes(id)){
        // console.log('hellel')
        // toast('Stored App on local store...')
        toast.warning('This id has exist...')
    } else{
        storedAppData.push(id)
        const data= JSON.stringify(storedAppData)
        localStorage.setItem('installApps', data)
        toast.success('Stored App on local store...')
    }

}
export default addToStoreDb