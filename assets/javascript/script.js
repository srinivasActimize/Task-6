
// on  default electronics section will be loaded
window.onload=()=>myfunc("electronics");

function myfunc(msg) {
  // console.log("prods", prods);

if (window.swiperInstance) {
    window.swiperInstance.destroy(true, true);
  }

    // fetching json file
    // let response = await fetch("json/mart.json");
    let prods= JSON.parse(items);
    // let prods = await response.json();
    let box = document.getElementById("data-box");
    // box.innerHTML = "";
    // let data = prods.filter(pro => pro.Type === msg);  
    let insert='';
       prods.forEach(product => {
        if(product.Type===msg){
        let price = product.Price;
        let discountPrice = product.Price - (product.Price / 100 * product.Discount);
        let name = product.name;
      
        insert+=`<div class="swiper-slide pt-3 pb-3 col-sm-12 col-md-4">
          <div class="card_1 h-100 border rounded" style="padding:5px;">
            <img src="${product.img}" alt="img" class="img-fluid border card-img-top rounded text-center mx-auto" 
                style="width: 16rem;height: 16rem">
            <div class="card-body p-2" id="my-card">                     
              <p><b>${name}</b></p>
              <p class="font-semibold"> <strike class="font-semibold">${price}</strike> ${discountPrice} (${product.Discount}% off)</p>
              <p class="mb-2">${starRepeat(product.Rating)}</p>
              <button type="button" class="btn btn-success w-100 font-semibold" onclick="modall()">Add to Cart</button>
            </div>
          </div>
          </div>`;
          
          }
        });
        box.innerHTML= insert;

    // data.forEach(product => {
      // let price = product.Price;
      // let discountPrice = product.Price - (product.Price / 100 * product.Discount);
      // let name = product.name;
     
      // let card = document.createElement("div");
      // card.classList.add('swiper-slide', 'pt-3', 'pb-3', 'col-sm-12', 'col-md-4');

      // let string = `
      //   <div class="card_1 h-100 border rounded" style="padding:5px;">
      //     <img src="${product.img}" alt="img" class="img-fluid border card-img-top rounded text-center mx-auto" 
      //          style="width: 16rem;height: 16rem">
      //     <div class="card-body p-2" id="my-card">                     
      //       <p><b>${name}</b></p>
      //       <p class="font-semibold"> <strike class="font-semibold">${price}</strike> ${discountPrice} (${product.Discount}% off)</p>
      //       <p class="mb-2">${starRepeat(product.Rating)}</p>
      //       <button type="button" class="btn btn-success w-100 font-semibold" onclick="modall()">Add to Cart</button>
      //     </div>
      //   </div>`;

    //   card.innerHTML = string;
       
    //   box.appendChild(card);
    // });

    resetSwiper();
  } 

// function used for creating starRating
function starRepeat(star) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= star)
      stars += '<i class="bi bi-star-fill"></i>';
    else
      stars += '<i class="bi bi-star"></i>';
  }
  return stars;
}

// resetting swiper whenever resize event occuredd
function resetSwiper() {
  window.swiperInstance = new Swiper(".mySwiper", {
    slidesPerView: slidersCount(),
    spaceBetween: 30,
    freeMode: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}

// setting cards count basedon screen size
function slidersCount() {
  var len = window.innerWidth;
  if (len < 576) return 1;
  else if (len >= 576 && len < 992) return 3;
  else if (len >= 992 && len < 1200) return 4;
  else return 4;
}

window.addEventListener('resize', function () {
  resetSwiper();
});

// modal will be called after clicking add to cart
function modall(){
  let mod=document.getElementById("modalll");
  let sri=new bootstrap.Modal(mod);
  sri.show()
}

// this function is for cart page.
function  bill(){
     document.getElementById('bill').innerHTML=`<div style="background-color:white;width:20rem;">
  <p>Price(4 items):     45000</p>
  <p>Discount:           -29000</p>
  <p>GST:                 79</p>
  <p>---------------------------</p>
  <p>Total amount:        16079</p>
  <p>---------------------------</p>
</div>`

    }

