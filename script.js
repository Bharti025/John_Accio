/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
 arr.map((employee)=>{
  if(employee.profession=="developer"){
  console.log(employee);
  }
})
}

function PrintDeveloperbyForEach() {
  arr.forEach((employee)=>{
    if(employee.profession=="developer"){
       console.log(employee);
    }
  })
}

function addData() {
  let newData={
    id:4, name:"susan", age:"20", profession:"intern"
  }
  arr.push(newData);
  console.log(newData);
  console.log(arr);
}

function removeAdmin() {
  arr=arr.filter((employee)=>{return employee.profession!=="admin";})
  console.log(arr);
}

function concatenateArray() {
 let arr1= [
  { id: 4, name: "kanishka", age: "28", profession: "developer" },
  { id: 5, name: "adete", age: "21", profession: "developer" },
  { id: 6, name: "bhawna", age: "29", profession: "admin" },
];
console.log(arr.concat(arr1));
}
