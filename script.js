function register() {
  var u = document.getElementById("user").value;
  var p = document.getElementById("pass").value;
  var c = document.getElementById("cpass").value;

  if (u == "" || p == "" || c == "") {
    alert("Please fill all fields");
  }
  else if (p != c) {
    alert("Passwords do not match");
  }
  else {
    alert("Registered Successfully");
  }
}
