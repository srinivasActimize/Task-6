item();
async function item() {
    let prods= await fetch("/assets/json/mart.json");
    let data= await prods.json();

    // let prod=data.filter(temp=>temp.Type===params);
    let el=data.filter(temp=>temp.Type=='electronics');
    let toy=data.filter(tem=>tem.Type==='Toys');
    let fas=data.filter(te=>te.Type==='Fashion');
    let mob=data.filter(t=>t.Type==='Mobiles');
                       //function used for resetting swiper
       

    mobilefunc(mob);
    toysfunc(toy);
    fashionfunc(fas);
    electfunc(el);

    resetSwiper();
    resetSwiper1();

}

function mobilefunc(data){

    let m=document.getElementById("mobile");
    m.innerHTML='';
    data.forEach(product => {
        let price=product.Price;
        let Discount= product.Price-(product.Price/100*product.Discount);
        let Name=product.name;
        let card=document.createElement("div");
        card.classList.add('swiper-slide');
        
        card.classList.add('pt-3');
        card.classList.add('pb-3');
        
        card.classList.add('col-sm-12');
        card.classList.add('col-md-4');
        let string='';

         string+=`      <div class="card_1" class="h-100" style="padding:5px;">
                        <img src="${product.img}"  alt="img" class="img-fluid border card-img-top" style="width: 16rem;height: 16rem;border-radius:50px">
                        <div class="card-body" id="my-card"style="padding-top:20px;">                     
                            <p><b>${Name}</b></p>
                            <p>Cost:<strike>${price}</strike></p>
                            <p>Final Price: ${Discount} (${product.Discount}% off)</p>
                            <p>Rating:${starRepeat(product.Rating)}</p>
                            <button type="button" class="btn btn-success" onclick="modall()">Add to Cart</button>
                        </div>
                      </div>`;
                      
        card.innerHTML=string;                    //string in temp variable will be assigned to card for DOM update
        m.appendChild(card);
      });   

}

function fashionfunc(data){
let F=document.getElementById("fashion");
    F.innerHTML='';
    data.forEach(product => {
        let price=product.Price;
        let Discount= product.Price-(product.Price/100*product.Discount);
        let Name=product.name;
        let card=document.createElement("div");
        card.classList.add('swiper-slide');
        
        card.classList.add('pt-3');
        card.classList.add('pb-3');
        
        card.classList.add('col-sm-12');
        card.classList.add('col-md-4');
        let stringg='';

         stringg=`      <div class="card_1" class="h-100">
                        <img src="${product.img}"  alt="img" class="img-fluid border card-img-top" style="width: 16rem;height: 16rem;border-radius:50px">
                        <div class="card-body" id="my-card"style="padding-top:20px;">                     
                            <p><b>${Name}</b></p>
                            <p>Cost:<strike>${price}</strike></p>
                            <p>Final Price: ${Discount} (${product.Discount}% off)</p>
                            <p>Rating:${starRepeat(product.Rating)}</p>
                            <button type="button" class="btn btn-success"onclick="modall()">Add to Cart</button>
                        </div>
                      </div>`;
        card.innerHTML=stringg;                    //string in temp variable will be assigned to card for DOM update
        F.appendChild(card);
      });
      
}

function toysfunc(data){
    let T=document.getElementById("toys");
    T.innerHTML='';
    data.forEach(product => {
        let price=product.Price;
        let Discount= product.Price-(product.Price/100*product.Discount);
        let Name=product.name;
        let card=document.createElement("div");
        card.classList.add('swiper-slide');
        
        card.classList.add('pt-3');
        card.classList.add('pb-3');
        
        card.classList.add('col-sm-12');
        card.classList.add('col-md-4');
        let stringgg='';

         stringgg+=`      <div class="card_1">
                        <img src="${product.img}"  alt="img" class="img-fluid border card-img-top" style="width: 16rem;height: 16rem;border-radius:50px">
                        <div class="card-body" id="my-card"style="padding-top:20px;">                     
                            <p><b>${Name}</b></p>
                            <p>Cost:<strike>${price}</strike></p>
                            <p>Final Price: ${Discount} (${product.Discount}% off)</p>
                            <p>Rating:${starRepeat(product.Rating)}</p>
                            <button type="button" class="btn btn-success"onclick="modall()">Add to Cart</button>
                        </div>
                      </div>`;
                      
        card.innerHTML=stringgg;                    //string in temp variable will be assigned to card for DOM update
        T.appendChild(card);
        
      });
        

}
function electfunc(data){

let E=document.getElementById("elect");
    E.innerHTML='';
    data.forEach(product => {
        let price=product.Price;
        let Discount= product.Price-(product.Price/100*product.Discount);
        let Name=product.name;
        let card=document.createElement("div");
        card.classList.add('swiper-slide');
        card.classList.add('pt-3');
        card.classList.add('pb-3');
        card.classList.add('col-sm-12');
        card.classList.add('col-md-4');
        let stringggg='';

         stringggg+=`      <div class="card_1" class="h-100">
                        <img src="${product.img}"  alt="img" class="img-fluid border card-img-top" style="width: 16rem;height: 16rem;border-radius:50px">
                        <div class="card-body" id="my-card"style="padding-top:20px;">                     
                            <p><b>${Name}</b></p>
                            <p > Cost:<strike>${price}</strike></p>
                            <p >Final Price: ${Discount} (${product.Discount}% off)</p>
                            <p >Rating:${starRepeat(product.Rating)}</p>
                            <button type="button" class="btn btn-success"onclick="modall()">Add to Cart</button>
                        </div>
                      </div>`;
                      
        card.innerHTML=stringggg;                    //string in temp variable will be assigned to card for DOM update
        E.appendChild(card);
        
      });
      // resetSwiper4();
       
}


function starRepeat(star){                  // function used for getting star rating 
    let stars = "";

    for(let i = 1; i <= 5; i++){
        if(i <= star)
            stars += '<i class="bi bi-star-fill"></i>';
        else
          stars += '<i class="bi bi-star"></i>';
        }
      return stars;
    }

    
    // var swiper;
    function resetSwiper() {                        //function used for resetting swiper
       if (window.swiperInstance) {
        window.swiperInstance.destroy();
      }
      window.swiperInstance = new Swiper(".mySwiper", {
        slidesPerView: slidersCount(),
        spaceBetween: 30,
        freeMode:true,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      }); 
    }

    function resetSwiper1() {                        //function used for resetting swiper
       if (window.swiperInstance) {
        window.swiperInstance.destroy();
      }
      window.swiperInstance = new Swiper(".mySwiper1", {
        slidesPerView: slidersCount(),
        spaceBetween: 30,
        freeMode:true,
        navigation: {
          nextEl: ".swiper-button-next1",
          prevEl: ".swiper-button-prev1",
        },
      }); 
    }

    // function resetSwiper2() {                        //function used for resetting swiper
    //    if (window.swiperInstance) {
    //     window.swiperInstance.destroy();
    //   }
    //   window.swiperInstance = new Swiper(".mySwiper2", {
    //     slidesPerView: slidersCount(),
    //     spaceBetween: 30,
    //     freeMode:true,
    //     navigation: {
    //       nextEl: ".swiper-button-next",
    //       prevEl: ".swiper-button-prev",
    //     },
    //   });
    // }
    // function resetSwiper3() {                        //function used for resetting swiper
    //    if (window.swiperInstance) {
    //     window.swiperInstance.destroy();
    //   }
    //   window.swiperInstance = new Swiper(".mySwiper3", {
    //     slidesPerView: slidersCount(),
    //     spaceBetween: 30,
    //     freeMode:true,
    //     navigation: {
    //       nextEl: ".swiper-button-next",
    //       prevEl: ".swiper-button-prev",
    //     },
    //   });
    // }
    // function resetSwiper4() {                        //function used for resetting swiper
    //    if (window.swiperInstance) {
    //     window.swiperInstance.destroy();
    //   }
    //   window.swiperInstance = new Swiper(".mySwiper4", {
    //     slidesPerView: slidersCount(),
    //     spaceBetween: 30,
    //     freeMode:true,
    //     navigation: {
    //       nextEl: ".swiper-button-next",
    //       prevEl: ".swiper-button-prev",
    //     },
    //   });
    // }
    function slidersCount(){                            //function used for setting number of slides for different devices.
        var len=window.innerWidth;
        var scr;
        if(len<576){
          scr=1;
        }
        else if(len>=576&&len<992){
          scr=2;
        }
        else if(len>=992&&len<1200){
          scr=3;  
        }
        else{
          scr=4;
        }
        return scr;
    }
    
function modall(){
  let mod=document.getElementById("modalll");
  let sri=new bootstrap.Modal(mod);
  sri.show()
}

window.addEventListener('resize',function(){            //if resizing event occurs this function will be executed
      resetSwiper();
      resetSwiper1();
    });
 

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