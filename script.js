window.onload = function () {
    let num = document.getElementById('num')
    let print = document.getElementById('print')
    let list = document.getElementById('list')

print.onclick=function(){
    let N=parseInt(num.value)
    for(let i=1;i<=N;i++)
        {list.innerHTML+='<li>'+ i + '</li>'}
}



}