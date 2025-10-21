let count = document.getElementById("count")
let text = document.getElementById("check")

 text.addEventListener("input" ,()=>{
    let no = text.value.length
count.textContent=`The lettters typed are ${no}`
 })

 let change= document.getElementById('change')
  let chang= document.getElementById('chang')
 let main1 = document.getElementsByClassName("h1")[0]
  let main2 = document.getElementsByClassName("h1")[1]
          chang.style.display="none"
change.addEventListener("click" , ()=>{
    document.body.style.backgroundColor="black"
    main1.style.color="white"
        main2.style.color="white"
        chang.style.display="block"

 chang.addEventListener("click" , ()=>{
    document.body.style.backgroundColor="white"
    main1.style.color="black"
        main2.style.color="black"
        
 })
 })


 let list = document.getElementById("list")
 let thing= list.getElementsByTagName("li") 
 let search = document.getElementById("search")
search.addEventListener("input" , ()=>{

    for (let i = 0; i < thing.length; i++) {
            let item = thing[i].textContent
  if (item.includes(search.value)) {
    thing[i].style.display = "block"; 
    } else {
      thing[i].style.display = "none"; 
    }

}

})

let input = document.getElementById("Add")
 let add= document.getElementById("add")
 let Item = document.getElementById("List")
 add.addEventListener("click" ,()=>{
    Item.innerHTML +=` <li>${input.value} <button id="del">delete</button></li>` 
del.addEventListener("click",()=>{
Item.innerHTML = ""
})
 })