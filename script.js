document.addEventListener("DOMContentLoaded",function(){
    var form=document.getElementById('taskForm');
    var inputs=document.getElementById('taskInput');
    var liste=document.getElementById('taskListe');
    form.addEventListener("submit",function(e){
        e.preventDefault();
        var taskText=inputs.value.trim();
        if(taskText!=""){
          addTask(taskText);
          inputs.value=" ";
    }
    });

function addTask(text){
    var li =document.createElement('li');
    li.textContent=text;
    let compbtn=document.createElement('button');
    compbtn.textContent="Completee";
    compbtn.className="comp_btn";

    var suppbtn=document.createElement('button');
    suppbtn.textContent="supprimer";
    suppbtn.className="supp_btn";   

    compbtn.addEventListener("click",function(){
        li.classList.toggle('completed');
    });

    suppbtn.addEventListener("click",function(){
        liste.removeChild(li);  
    });
    li.appendChild(compbtn);
    li.appendChild(suppbtn);
   
    liste.appendChild(li);
}
});
function showSection(id){
    document.getElementById('ToDo').classList.remove('active');
    document.getElementById('Notes').classList.remove('active');
    document.getElementById('Timer').classList.remove('active');
    document.getElementById('Paramètres').classList.remove('active');
    id.classList.toggle('active');
}
function addNote(){
    var titre =document.getElementById('noteTitle').value;
    var note=document.getElementById('noteInput').value;
    if(titre==" " || note==" "){
        console.log("note ou titre vide");
        return;
    }
    else{
        document.getElementById('note_vide').innerHTML="";

        let tr=document.createElement('tr');
        let td1=document.createElement('td');
        let td2=document.createElement('td');
        let td3=document.createElement('td'); 

        let btn_sup=document.createElement('button') ;
        btn_sup.textContent="supprimer";
        btn_sup.style.background="#dc3545";
        btn_sup.style.color="white";
        btn_sup.addEventListener("click", function () {
        tr.remove();    
        });
        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        td1.textContent=titre;
        td2.textContent=note;
         td3.appendChild(btn_sup);

         document.getElementById('tabl').appendChild(tr);
         
        
    }
    document.getElementById('noteTitle').value=" ";
    document.getElementById('noteInput').value=" ";
}
document.getElementById('darkMode').addEventListener("click",function(){
    document.body.classList.toggle('dark')
});
let seconds=0;
let interval=null;
function startTimer(){
    if(interval!=null) return;
    interval =setInterval(function(){
        seconds++;
        document.getElementById('time').innerText=seconds;
    },1000);
}
function stopTimer(){
    clearInterval(interval);
    interval=null;
}
function resetTimer(){
    stopTimer();
    seconds=0;
    document.getElementById('time').innerText=0;
}
function resetNotes() {
    let table = document.getElementById('tabl');
    while (table.rows.length > 1) {
        table.deleteRow(1);
    }
}

