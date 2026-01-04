window.onload = function(){
    displayData();
};

function dataSubmit(){
    let name = document.getElementById('inputname').value;
    let email = document.getElementById('inputemail').value;
    let contact = document.getElementById('inputcontact').value;

    if(name === "" || email === ""){
        alert("Please enter details");
        return false;
    }
    if(contact === "" || contact.length !=10){
        alert("Please enter your number");
        return false;
    }

    let data = JSON.parse(localStorage.getItem("usersData")) || [];

    let newData = {name:name, email:email, contact:contact};

    data.push(newData);

    localStorage.setItem("usersData", JSON.stringify(data));

    displayData();

    document.getElementById("operation").reset();
    return false;
}

function displayData(){
    let tablebody = document.getElementById("tablebody");
    let data = JSON.parse(localStorage.getItem("usersData")) || [];

    tablebody.innerHTML = "";

    data.forEach((item,index) =>{
        tablebody.innerHTML +=`
        <tr>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.contact}</td>
        <td>
            <button class="btn-edit" onclick="editItem(${index})">Edit</button>
            <button class="btn-delete" onclick="deleteItem(${index})">Delete</button>
        </td>
        </tr>
        `;
    });
}

function editItem(index){
    let data = JSON.parse(localStorage.getItem("usersData")) || [];
    let item = data[index];

    document.getElementById("inputname").value = item.name;
    document.getElementById("inputemail").value = item.email;
    document.getElementById("inputcontact").value = item.contact;

    data.splice(index,1);
    localStorage.setItem("usersData", JSON.stringify(data));
    displayData();
}

function deleteItem(index){
    let data = JSON.parse(localStorage.getItem("usersData")) || [];
    data.splice(index,1);
    localStorage.setItem("usersData", JSON.stringify(data));
    displayData();
}
