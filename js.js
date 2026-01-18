// const videoRef = document.querySelectorAll("video")


// const videoObserver = new IntersectionObserver(([entrys]) => {
    
//     const video = entrys.target
//     if(entrys.isIntersecting){
//         video.play()
//     }else{
//         video.pause()
//     }
    
    
    
// },{
//     threshold:[0.2, 0.8]
// }) 



// videoRef.forEach((item)=>videoObserver.observe(item))


 
const videoObserver = new IntersectionObserver(([entrys]) => {
    const video = entrys.target
    if(entrys.isIntersecting){
        video.play()
    }else{
        video.pause()
    }
},{
    threshold:[0.2, 0.8]
}) 
videoObserver.observe(document.querySelector("video"))