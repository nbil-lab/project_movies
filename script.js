
function addMovie() {
    var movieTitle = document.getElementById("inputTitle").value;
    var movieYear = document.getElementById("inputYear").value;
    var movieActors = document.getElementById("inputActors").value;
    if (movieTitle=="" || movieYear=="" || movieActors==""){
        alert("Movie data incorrect!")
        return 
    }
    var li = document.createElement("li");
     li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("moviesList").appendChild(li);
               
                
                
    console.log(movieTitle + movieYear + movieActors);
    alert(movieTitle + movieYear + movieActors);
    }
    function deleteMovies(){
        var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
        for( var i=0; i < checkedBoxes.length; i++ ) {
            document.getElementById("moviesList").removeChild(checkedBoxes[i].parentNode)
        }
                //document.querySelectorAll("input[type='checkbox']:checked").forEach(checkedBoxes)    
}
