let inp=document.getElementById('in');
let btns=document.getElementById('btn');
let list=document.getElementById('tlist');
btns.addEventListener('click',()=>{
    let ans=inp.value;
    let li=document.createElement('li');
    li.innerHTML =`${ans} <button id='del'>Delete</button>`;
    list.appendChild(li);
    li.querySelector('#del').addEventListener('click',()=>{
        li.remove();
    })
    inp.value='';     
})