let string =" ";
let buttons =document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            document.querySelector('input').value = string;
        }
        else if(e.target.innerHTML == 'C'){
            string = " ";
            document.querySelector('input').value = string;
        }
        else {
            try{
                console.log(e.target)
                 string = string  + e.target.innerHTML;
                document.querySelector('input').value = string;
            }
            catch(error){
                console.log("You are giving wrong input");
            }
        }
        }) //edike if else ta use na korle answer er sathe equal sign show kore
       
    });
