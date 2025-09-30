var BookmarkerInput = document.getElementById("name");
var UrlInput = document.getElementById("URL");

SitesContainer = [];
if (localStorage.getItem("site") != null) {
    SitesContainer = JSON.parse(localStorage.getItem("site"));
    Display();
}
function Add() {
    if(Validation(BookmarkerInput)&&
    Validation(UrlInput)
){
var site = {
        name: BookmarkerInput.value,
        URL: UrlInput.value,
    }
    SitesContainer.push(site);
    localStorage.setItem("site", JSON.stringify(SitesContainer));
    Display();
    clear();

}
else{
   Swal.fire({
  icon: "error",
  title: "Oops...",
  text: `Site Name or Url is not valid, Please follow the rules below :
Site name must contain at least 3 characters
Site URL must be a valid one`,
  footer: '<a href="#">Why do I have this issue?</a>'
});
    
}
}
    
function clear() {
    BookmarkerInput.value = null;
    UrlInput.value = null;
}
function Display() {
    var index = 1;
    var cartona = "";
    for (var i = 0; i < SitesContainer.length; i++) {
        cartona += `<tr>
        <td>${index++}</td>
        <td>${SitesContainer[i].name}</td>
                  <td> <button class="btn" id="VisitBtn"><a href="${SitesContainer[i].URL}" target="_blank" class="text-decoration-none text-white"><i class="fa-solid fa-eye"></i> Visit</a></button></td>
     <td><button class="btn btn-danger" onclick="Delete(${i})" ><i class="fa-solid fa-trash"></i> Delete</button></td>

    </tr>`
    }

    document.getElementById("TableBody").innerHTML = cartona;
}
function Delete(deletedIndex) {
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
       SitesContainer.splice(deletedIndex, 1);
    Display();
    localStorage.setItem("site", JSON.stringify(SitesContainer));
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
 


}
function Validation(ele) {
    var regex = {
        name: /^[a-z A-Z]{3,}$/,
        URL: /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}([\/\w.-]*)*\/?$/,
    }

    if (regex[ele.id].test(ele.value)) {
         ele.classList.remove('is-invalid')
            ele.classList.add('is-valid')
        if (ValidationBookMark(ele.value)) {
                   ele.classList.remove('is-invalid')
            ele.nextElementSibling.classList.add("d-none");
            return true;
        }
        else{
                   ele.classList.add('is-invalid')
        ele.nextElementSibling.classList.remove("d-none");
        }
    }
    else {
        ele.classList.remove('is-valid')
        ele.classList.add('is-invalid')
        ele.nextElementSibling.classList.remove("d-none");
        return false;
    }

}
function ValidationBookMark(index) {
    var count = 0;
    for (var i = 0; i < SitesContainer.length; i++) {
        if (SitesContainer[i].name==index) {
            count++;

            // return true;
        }
    }
    if (count > 0) {
        return false;
    }
    else {
        return true;
    }
}

