// step 1
let originalNamesList = ["Dania", "Omar" , "Lina", "Rami"];
let studentsNames = originalNamesList;
console.log(studentsNames);

// step 2

studentsNames.push("sara");
console.log(studentsNames);

//step 3

studentsNames.unshift("Adam");
console.log(studentsNames);

//step 4

let linaIndex = studentsNames.indexOf("Lina");
studentsNames.splice(linaIndex, 1, "Lamar");
console.log(studentsNames);

// step 5

let removedLast= studentsNames.pop();

console.log(studentsNames);
console.log('Last name removed was:',removedLast);

// step 6

let removedFirst= studentsNames.shift();

console.log(studentsNames);
console.log('First name removed was:',removedFirst);

// step 7 

let hasRami = studentsNames.includes("Rami");
if (hasRami===true){
    console.log(`Array has Rami? yes`);
}
else {console.log(`Array has Rami? no`);}

// step 8
if(studentsNames.includes("Omar")){
    let omarIndex = studentsNames.indexOf("Omar");
console.log(`index of Omar is: ${omarIndex}`);
}
else { console.log(`Omar is not on the list.`);}

//step 9

let groupA=[studentsNames[0], studentsNames[1]];
console.log("Group A:"+groupA);

//step 10

let groupB=["Nour", "Tala"];
// let allGroups=[groupA , groupB];
let allGroups = groupA.concat(groupB);
console.log("Group B:"+ groupB);
console.log("All Groups(A+B):"+ allGroups);

// step 11
let groupString ="";
let numNames = allGroups.length-1;
for(let i=0; i<=numNames; i++){

    groupString += `${allGroups[i]} |`
}
console.log("groupString:"+groupString);

// step 12
let ascendingNamesArray=[];
for(let item of originalNamesList){
ascendingNamesArray.push(item);
}
// console.log(originalNamesList);
console.log("Ascending Names Array:"+ascendingNamesArray.sort());

//step 13

console.log("Descending Names Array:"+ascendingNamesArray.sort().reverse());

//step 14
let seats = [1, 2, 3, 4, 5];
let reservedSeats= seats.slice();
reservedSeats.splice(1, 3,"Reserved","Reserved","Reserved");
console.log("reserved seats:"+reservedSeats);

// step 15 

let studentsNamesString= studentsNames.join(" ");
console.log("student string:"+ studentsNamesString);