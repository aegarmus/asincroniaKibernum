
const BASE_URL = "https://digi-api.com/api/v1";


const getListDigimon = async() => {
    try {
        const response = await fetch(`${BASE_URL}/digimon`)
        const digimons = await response.json()
        return digimons
    } catch (error) {
        
    }
}


const getDigimonPage = async(page) => {
    try {
        const response = await fetch(`${BASE_URL}/digimon?page=${page}`)
        const digimonList = await response.json()
        console.log( digimonList)
    } catch (error) {
        
    }
}


getDigimonPage(5)