const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event){
    event.preventDefault();

    if (input.value.trim() === ""){
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        input.classList.remove("valid");
    }
    else{
        errorMessage.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
                
        const li = document.createElement("li");
        li.textContent = input.value;
        list.append(li);
                
        input.value = "";
        input.classList.remove("valid");
    }
});