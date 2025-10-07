signup();

function signup(){
    let doc= document.getElementById("data");

    doc.innerHTML=`<div class="container">             <!--container used for form structure-->
        <form id="demo"  novalidate autocomplete="off" style="padding: 30px;" class="bg-light border border-1 rounded-3">
        <div class="row">
            <div class="col-md-6 col-sm-12">        <!--row and col used for responsive design-->
                      Your Name
                     <input id="name1"  type="text" class="form-control border border-secondary mt-2" required pattern="^[A-Z a-z]+$" placeholder="Full name" aria-label="First name" />            <!--for name-->
                     <p id="name" class="text-danger"></p>                <!--for error message-->
            </div>
            <div class="col-md-6 col-sm-12">
                    Email: <input id="mail2"  type="email" class="form-control border border-secondary mt-2" placeholder="email" aria-label="email">        <!--for email-->
                    <p id="mail" class="text-danger"><br></p>
             </div>
            
        </div>
                <div class="row">
                    <div class="col-md-6 col-sm-12">
                        Enter a password : <input class="form-control border border-secondary mt-2" type="password" id="pswd"/> <!--for password-->
                         8 to 20 characters which contain at least one numeric digit, one uppercase and one lowercase letter
                         1 special character<br>
                        <p id="pass1" class="text-danger"></p><br>
                        </div>

                        <div class="col-md-6 col-sm-12">
                        Confirm password :  <input type="password" class="form-control border-secondary mt-2" id="pswd2"/>
                        <p id="pass2" class="text-danger"></p>

                        <p id="pass" class="text-danger"></p>
                    </div>
                </div>

        <div class="row">
            <div class="col-md-6 col-sm-12">                <!--for mobile-->
              Mobile: <input  id="mob5" type="text" class="form-control border border-secondary mt-2" placeholder=" " aria-label="Mobile" required pattern="^[0-9]{10}$" maxlength="10">
               <p id="mobile" class="text-danger"><br></p>
            </div>
            <p id="default"></p>
           <div class="d-grid gap-2 col-2 mx-auto">
                      <button class="btn btn-primary" type="button" onclick="signup2()">Save</button>
                
             </div>
            </div>
         </form>
    </div>
`;

}



function signup2(){

    let pTag=document.getElementById("default");
    let nam=document.getElementById("name1").value;
    let mail=document.getElementById("mail2").value;    
    let mobile=document.getElementById("mob5").value;            
   let pass1= document.getElementById("pswd").value;
   let pass2= document.getElementById("pswd2").value;

   document.getElementById("default").innerHTML="";
   document.getElementById("name").innerHTML="";
    document.getElementById("mail").innerHTML="";
    document.getElementById("pass").innerHTML="";
    document.getElementById("pass1").innerHTML="";
    document.getElementById("pass2").innerHTML="";

let specialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

if(nam.length<3){                   //name validation
    document.getElementById("name").innerHTML="Enter a name(atleast 3 characters)";
    return ;
}
else if(/[0-9]/.test(nam)){
    document.getElementById("name").innerHTML="Enter name without numbers";
    return ;
}
else if(nam[0]!=nam[0].toUpperCase()){
       document.getElementById("name").innerHTML="First letter has to be capital";
        return ;
    
}
else if(specialChars.test(nam)){
    document.getElementById("name").innerHTML="Enter without special characters";
    return ;
}
else{
   document.getElementById("name").innerHTML="";
    
}

let mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
if(mail.match(mailformat)){
        pTag=document.getElementById("mail");
        pTag.innerHTML="";
}
else{
        pTag=document.getElementById("mail");
        pTag.innerHTML="You have entered an invalid email address!";
        return;
}   
let password=  /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,20}$/;
     if(pass1.length<1){
            pTag=document.getElementById("pass1");
            pTag.innerHTML="Password cannot be empty";
            return ;
        }
    
    else if(!/[A-Z]/.test(pass1)){
    document.getElementById("pass1").innerHTML="Enter atleast one uppercase letter";
    return ;
    }
    else if(!/[a-z]/.test(pass1)){
        document.getElementById("pass1").innerHTML="Enter atleast one lowercase letter";
        return ;
        }
    else if(!/[0-9]/.test(pass1)){
        document.getElementById("pass1").innerHTML="Enter atleast one digit";
        return ;
    }
    else if(!/[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/`~]/.test(pass1)){
         document.getElementById("pass1").innerHTML="Enter atleast one special character";
        return ;
    }  
    else if(pass2.length<1){
            pTag=document.getElementById("pass2");
            pTag.innerHTML="Confirm Password cannot be empty";
            return ;
    }
    else if(pass1!=pass2){
            pTag=document.getElementById("pass");
            pTag.innerHTML="Passwords do not match";
            return ;
        }
    else{
            pTag=document.getElementById("pass");
            pTag.innerHTML="";
            document.getElementById("pass1").innerHTML="";
            document.getElementById("pass2").innerHTML="";
        }

if(isNaN(mobile)||mobile.length!=10){             //mobile number validation    
    document.getElementById("mobile").innerHTML="enter mobile number";
    return ;
}
else if(mobile[0]<6){
    document.getElementById("mobile").innerHTML="invalid mobile number";
    return ;
}
else{
    document.getElementById("mobile").innerHTML="";
    
}

let mod=document.getElementById("exampleModal");
     let sri=new bootstrap.Modal(mod);

     sri.show();

}







function login2(){
    let pass1= document.getElementById("pswd").value;
     let mail=document.getElementById("mail2").value;
     document.getElementById("mail").innerHTML="";
    document.getElementById("pass").innerHTML="";
   


let mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
if(mail.match(mailformat)){
        document.getElementById("mail").innerHTML="";
        
}
else{
        document.getElementById("mail").innerHTML="You have entered an invalid email address!";
       return;
}   

     if(pass1.length<1){
            document.getElementById("pass1").innerHTML="Password cannot be empty";
            
            return ;
        }
    
    else if(!/[A-Z]/.test(pass1)){
    document.getElementById("pass1").innerHTML="Enter atleast one uppercase letter";
    return ;
    }
    else if(!/[a-z]/.test(pass1)){
        document.getElementById("pass1").innerHTML="Enter atleast one lowercase letter";
        return ;
        }
    else if(!/[0-9]/.test(pass1)){
        document.getElementById("pass1").innerHTML="Enter atleast one digit";
        return ;
    }
    

let mod=document.getElementById("exampleModal");
     let sri=new bootstrap.Modal(mod);

     sri.show();
}


function login(){
    let doc=document.getElementById("demo");
    doc.innerHTML=`<div class="container" style="width:400px;" >             <!--container used for form structure-->
        <form id="demo"  novalidate autocomplete="off" style="padding: 30px;" class="bg-light border border-1 rounded-3">
        
            <div>
                    Email: <input id="mail2"  type="email" class="form-control border border-secondary mt-2" placeholder="email" aria-label="email">        <!--for email-->
                    <p id="mail" class="text-danger"><br></p>
            </div>
            
            <div>
                        Enter a password : <input id="pswd" type="password" class="form-control border border-secondary mt-2"  /> <!--for password-->
                         <br>
                        <p id="pass1" class="text-danger"></p><br>
                 <div class="d-grid gap-2 col-6 mx-auto">
                    <button class="btn btn-danger" type="button" > forgot passwordd</button>
                      <button class="btn btn-primary" type="button" onclick="login2()">Login</button>
                
             </div>`
}
