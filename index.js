let inp1 = document.getElementById('inp1');
let inp2 = document.getElementById('inp2');
let inp3 = document.getElementById('inp3');
let inp4 = document.getElementById('inp4')
let btn = document.getElementById('btn');
let h3 = document.getElementById('h3');
let spans = document.getElementById('spans')
let span1 = document.getElementById('span1');
let span2 = document.getElementById('span2');
let span3 = document.getElementById('span3');
let span4 = document.getElementById('span4');
let btn2 = document.getElementById('btn2');
let copy = document.getElementById('copy')
function x(){
    setTimeout(() => {
        h3.style.display = 'none'
        h3.innerText = '';
    }, 1800);
}
btn.onclick = function(){
    if(inp1.value === ""){
        h3.style.display = 'block'
        h3.innerText = 'Please Enter The Original Price';
        x()
        return;
    }
    if(inp2.value === ""){
        h3.style.display = 'block'
        h3.innerText = 'Please Enter The Discount Percentage';
        x();
        return;
    }
    if(inp3.value === ""){
        h3.style.display = 'block'
        h3.innerText = 'Please Enter The Tax Percentage';
        x();
        return;
    }
    if(inp4.value === ""){
        h3.style.display = 'block';
        h3.innerText = 'Please Enter The Monthly Payment';
        return;
    }
    acount();
    inp1.value ='';
    inp2.value='';
    inp3.value='';
    inp4.value='';
}
function acount(){
    let numberinp1 = Number(inp1.value);
    let numberinp2 = Number(inp2.value);
    let numberinp3 = Number(inp3.value);
    let numberinp4 = Number(inp4.value)
    let result1 = numberinp2 / 100 * numberinp1;
    let result2 = numberinp1 - result1;
    let result3 = (numberinp3 / 100) * result2;
    let result4 = Math.ceil(numberinp1 / numberinp4);
    let result5 = Math.floor(result4 / 12);
    let result6 = result4 % 12;
    console.log("مبلغ الخصم: "+result1);
    console.log("السعر بعد الخصم: "+result2);
    console.log("مبلغ الضريبة: "+result3)
    console.log(result4);
    console.log(result5);
    console.log(result6);
    function Showresult(){
        spans.style.display = 'block';
        span1.innerText = 'Discount amount: ' + Math.round(result1) + ' $';
        span2.innerText = 'Price after discount: ' +Math.round(result2) + " $";
        span3.innerText = 'Tax amount: ' + result3 + " $";
        if(result5 >= 0){
            span4.innerText = 'Number of month: ' + Math.ceil(result4);
        }else{
            span4.innerText = 'Number of years: ' + Math.floor(result5);
        }
    }
    Showresult();
    btn2.style.display ='block'
    copy.style.display = 'block';
}
btn2.onclick = function(){
    span1.innerText = '';
    span2.innerText ='';
    span3.innerText ='';
    span4.innerText ='';
    spans.style.display ='none';
    btn2.style.display = 'none';
    copy.style.display = 'none'
}
function copyresult(){
    copy.addEventListener('click',() => {
        let copytext = spans.innerText;
        navigator.clipboard.writeText(copytext).then(() =>{
            let Originaltext = copy.innerText;
            copy.innerText = "The result was copied";
            setTimeout(() => {
                copy.innerText = Originaltext;
            }, 2000);
        }).catch(err => {
            console.error('فشل النسخ: ', err);
        })
    })
}
copyresult();