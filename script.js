let customerId = document.getElementById("customerId")

customerId.addEventListener('input',e=>{
    let {name,value} = e.target;
    console.log(name=value)
})
