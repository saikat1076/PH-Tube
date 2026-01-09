function removeClass(){
const activeClass = document.getElementsByClassName('active')
for(let btn of activeClass){
    btn.classList.remove('active');
}

}



const categoryVideo = (id) =>{
   
   fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
.then((res) => res.json())
.then((data) => {
    removeClass()
    const button = document.getElementById(`btn-${id}`);
    button.classList.add('active')
    displayVideos(data.category)
})
 .catch((err) => console.log('error:', err)
 )
}
    


const loadCategory = () =>{
fetch('https://openapi.programming-hero.com/api/phero-tube/categories')

.then((res) => res.json())
.then((data) => displayCategories(data.categories))
 .catch((err) => console.log('error:', err)
 )
}
const displayCategories = (categories) =>{
    const sawCategory = document.getElementById('category')
categories.forEach(item => {
    console.log(item);
    
    const div = document.createElement('div');
    div.innerHTML = `
    <button id="btn-${item.category_id}" onclick="categoryVideo(${item.category_id})" class="btn">${item.category}</button>
    `
    sawCategory.append(div);
});

}
const loadVideos = () =>{
fetch('https://openapi.programming-hero.com/api/phero-tube/videos')
.then((res) => res.json())
.then((data) => displayVideos(data.videos))
 .catch((err) => console.log('error:', err)
 )
}
const displayVideos = (videos) =>{
    const sawVideos = document.getElementById('videos')
    sawVideos.innerHTML = '';
    //  ? :

    if (videos.length === 0) {
     sawVideos.innerHTML = `
  <div class="col-span-full flex justify-center items-center mt-10">
    <img class="h-32 w-32 opacity-70"
         src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png
"
         alt="No Data Found"/>
  </div>
`;
;
        return;
    }



videos.forEach(video => {
    console.log(video);
    
    const div = document.createElement('div');
      div.classList = "card bg-base-100 shadow-xl";

  div.innerHTML = `
    <figure>
      <img src="${video.thumbnail}" alt="${video.title}" class="w-full h-48 object-cover"/>
    </figure>

    <div class="card-body p-4">
      <div class="flex gap-3">
        <img src="${video.authors[0].profile_picture}" 
             class="w-10 h-10 rounded-full"/>

        <div>
          <h2 class="card-title text-sm font-bold">
            ${video.title}
          </h2>

          <p class="text-sm text-gray-500 flex items-center gap-1">
            ${video.authors[0].profile_name}
            ${video.authors[0].verified ? `<img class="h-5 w-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png" alt=""/>` : ""}
          </p>

          <p class="text-xs text-gray-400">
            ${video.others.views} views
          </p>
        </div>
      </div>
    </div>
  `
    sawVideos.appendChild(div);
});

}





















loadCategory();
loadVideos();