
//schooler teacher

let my_teachers = ["Kamrul Guru","Rony Guru","Mehraz Guru","Kamal Guru"];
document.getElementById("array1").textContent = my_teachers.sort();

let my_numbers = [7,11,23,48,-79,0,-9];
document.getElementById("array2").textContent = my_numbers;


function ascending(){
    let sort_a = my_numbers.sort(function(a,b){return a-b});
    document.getElementById("sorted").innerHTML = sort_a;
}

function descending(){
    let sort_d =  my_numbers.sort(function(a,b){return b-a});
    document.getElementById("sorted").innerHTML = sort_d;
}

let func = (a)=>(a*2)**2;
let map_array = my_numbers.map(func);
document.getElementById("map").innerHTML = map_array;

