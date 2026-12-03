alert("Hello from Chaitanya");
var users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]

var currentUserIndex = 0;

// in index.html
// <button onclick="toggleUser()"> Toggle User </button>

function toggleUser() {
    currentUserIndex = (currentUserIndex+ 1) % users.length;

    var userImage = document.getElementById("user-img");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src = users[currentUserIndex].image;
    userName.innerHTML = users[currentUserIndex].name;
    userGender.innerHTML = users[currentUserIndex].gender;
}
function randomUser() {

    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {

            var userImage = document.getElementById("user-img");
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");

            userImage.src = data.results[0].picture.large;

            userName.innerHTML =
                data.results[0].name.first + " " +
                data.results[0].name.last;

            userGender.innerHTML = data.results[0].gender;

        })
        .catch(function(err) {
            console.log(err);
        });
}