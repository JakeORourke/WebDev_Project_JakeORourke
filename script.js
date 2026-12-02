function validateForm() {
 event.preventDefault();   // Stop page reload
  let x = document.forms["myForm"]["fname"].value;

  if (x === "") {
    alert("Name must be filled out");
    return;
  }

  console.log(x);
}
const form = document.forms["myForm"];
const box = document.createElement("textarea");
box.id = "message";
box.name = "message";
box.placeholder = "Enter message";

// Insert before the Submit button so it sits right with the form fields
const submitBtn = form.querySelector('input[type="submit"]');
form.insertBefore(box, submitBtn);