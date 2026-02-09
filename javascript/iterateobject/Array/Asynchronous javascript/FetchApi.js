fetch("https://fakestoreapi.com/users/as")
    .then((response) => {
        if(!response.ok){
            throw new Error("Data not found")
        }
        return response.json(); // to convert backend data to normal javascript object (response.json())
        console.log(response.ok);
        
        return response.json(); // to convert backend data to normal javascript object (response.json())
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error)=>{console.log(error.message);
    })

    async function fetchData(){
        try{
            let response = await fetch("https://fakestoreapi.com/users/")

            if(!response.ok){
                throw new Error("Data Not found")
            }
            else{
            let data = await response.json()
            console.log(data[0]);
            }            
        }
        catch(error){
            console.log(error.message);
            
        }
    }
    fetchData()