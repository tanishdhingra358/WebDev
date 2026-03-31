function downloadMovie(url){
    return new Promise((res,rej)=>{
        if(!url) rej("URL not found");
        else{
            console.log("Download Started")
            setTimeout(()=>{
                let movieName=url.split('/').pop();
                res(movieName); 
            },2000)
            
        }
    });
}

let p=downloadMovie('http://fakeurl.com/movie/interstellar.mp4')
// let p=downloadMovie();//will show url not found as no url is passed to promise/fxn

p.then(function(movieName){
    console.log("Downloaded", movieName)
})
/* ye bhi same code hai for above, can write both
p.then((movieName)=>{
    console.log("Downloaded", movieName)
})
*/
.catch((msg)=>{
    console.log(msg);
})