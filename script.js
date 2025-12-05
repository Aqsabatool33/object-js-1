let kills = {
    id : 66,
    fname : "aliza"
}

kills.lname = "tanveer"
console.log(kills);
kills.fname = "kinza"
console.log(kills);
delete kills.id;
console.log(kills);

const data =[
    {id: 0, fname:"aqsa"},
    {id:1, fname:"dania"},
    {id:2, fname:"rahim"},
    {id:3, fname:"aliyan"}
]

console.log(data[0], "id");
for(let i =0; i<data.length; i++){
    console.log(data[i].fname);
    console.log(data[i].id);
    data[i].id=999;
}

console.log((data));

const newdataa ={
    id:999,
    fname:"ujala"
}

data.push(newdataa)
console.log((data));

const Object1 ={
    id:999,
    lname:"mujhtuba",
    class:5
}

const Object2 ={
    id:555,
    fname:"muhammad",
    section:"c"
}

const marge ={
    ...Object1,
    ...Object2
}

console.log(marge);
