listOfAlarm = []

document.getElementById("time").innerHTML = new Date().toLocaleTimeString();
setInterval(() => {
  document.getElementById("time").innerHTML = new Date().toLocaleTimeString();
  //check if any one time reached and pop and popup show with sound
  listContainer = document.getElementById("list");
  childList = listContainer.children;
  let now = new Date().getTime();
  for(let i = 0 ; i < childList.length ; i++ ){
    // check if less
    let alarmTime = new Date(childList[i].innerHTML).getTime();
    console.log(now +" " + alarmTime);
    if ( now >= alarmTime){
        alert("alarm ringing !");
        childList[i].remove();
        i--;
    }

  }
}, 1000);

document.getElementById("set-clock").onclick = function() {
    var curr_alarm = document.getElementById("timer").value;
    listOfAlarm.push(curr_alarm);
    addInList();   
}

function addInList(){
    let listContainer = document.getElementById("list");
    let li = document.createElement("li");
    li.textContent = listOfAlarm[listOfAlarm.length-1];
    console.log(li);
    listContainer.appendChild(li);
    console.log(listContainer)
}

function resetList(){
    let listContainer = document.getElementById("list");
    listContainer.innerHTML = ""
     let li = document.createElement("li");
    for(let i = 0 ; i<listOfAlarm.length ; i++){
        li.textContent = listOfAlarm[i];
        listContainer.appendChild(li);
    }
}


