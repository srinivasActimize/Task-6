myfunc("electronics");

async function myfunc(msg) {
  try {
    let response = await fetch("/assets/json/mart.json");
    let prods = await response.json();
    console.log("Fetched data:", prods);

    let box = document.getElementById("containerr11");
    box.innerHTML = "";

    // adjust the property name as per your JSON
    let data = prods.filter(pro => pro.Type === msg);  

    data.forEach(product => {
      let price = product.Price;
      let discountPrice = product.Price - (product.Price / 100 * product.Discount);
      let name = product.name;

      let card = document.createElement("div");
      card.classList.add('swiper-slide', 'pt-3', 'pb-3', 'col-sm-12', 'col-md-4');

      let string = `
        <div class="card_1 h-100" style="padding:5px;">
          <img src="${product.img}" alt="img" class="img-fluid border card-img-top" 
               style="width: 16rem;height: 16rem;border-radius:50px">
          <div class="card-body" id="my-card" style="padding-top:20px;">                     
            <p><b>${name}</b></p>
            <p>Cost: <strike>${price}</strike></p>
            <p>Final Price: ${discountPrice} (${product.Discount}% off)</p>
            <p>Rating: ${starRepeat(product.Rating)}</p>
            <button type="button" class="btn btn-success" onclick="modall()">Add to Cart</button>
          </div>
        </div>`;

      card.innerHTML = string;
      box.appendChild(card);
    });

    resetSwiper();
  } catch (error) {
    console.log("error:", error);
  }
}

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

function slidersCount() {
  var len = window.innerWidth;
  if (len < 576) return 1;
  else if (len >= 576 && len < 992) return 2;
  else if (len >= 992 && len < 1200) return 3;
  else return 4;
}

window.addEventListener('resize', function () {
  resetSwiper();
});

function modall(){
  let mod=document.getElementById("modalll");
  let sri=new bootstrap.Modal(mod);
  sri.show()
}


function  bill(){
     document.getElementById('bill').innerHTML=`<div style="background-color:white;margin-left:30%;width:20rem;">
  <p>Price(4 items):     45000</p>
  <p>Discount:           -29000</p>
  <p>GST:                 79</p>
  <p>---------------------------</p>
  <p>Total amount:        16079</p>
  <p>---------------------------</p>
</div>`

    }

