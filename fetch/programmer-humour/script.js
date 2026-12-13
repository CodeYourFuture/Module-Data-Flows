const url = "https://xkcd.now.sh/?comic=latest";

async function getcomic(){
    try {
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        console.log(data);

        if (!data.img){
            throw new Error("No image found in the response");            
        }
        const img = document.getElementById("comic");
        img.src = data.img;
        img.alt = data.alt || data.title;
        document.getElementById("comic-title").textcontent = data.title;

    }
    catch (error){
        console.error("could not load comic:", error);
        document.getElementById("error").textContent = "Could not load comic. Please try again later.";
    }
}
getcomic();
