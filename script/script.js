// const button = document.querySelectorAll('.btn-complete');
// button.forEach(function(btn){
//     btn.addEventListener('click', function(){
//         btn.disabled = true;
//         btn.classList.add('opacity-40', 'cursor-not-allowed');
//         // btn.textContent = 'Done';
//     })
// })

var taskCountE1 = document.getElementById('task-count');
var doneCountE1 = document.getElementById('done-count');
var activityBox = document.getElementById('activity-box');

var taskCount = parseInt(taskCountE1.innerText);
var doneCount = parseInt(doneCountE1.innerText);

var buttons = document.querySelectorAll('.btn-complete');
for(var i = 0; i < buttons.length; i++){
    buttons[i].addEventListener('click', function(){
        this.disabled = true;
        this.style.opacity = 0.5; 

        if(taskCount > 0) taskCount--;
        taskCountE1.innerText = taskCount;

        doneCount++;
        doneCountE1.innerText = doneCount;

        var name = this.parentNode.parentNode.querySelector("h3").innerText;

        var now = new Date();
        var time = now.toLocaleTimeString();
        var msg = document.createElement('div');
        msg.className = 'activity-msg text-sm text-gray-600 bg-[#F4F7FF] rounded-lg p-3';
        msg.innerHTML = "You have completed the task <strong>" + name + "</strong> at " + time;

        activityBox.appendChild(msg);
    })
}

  // clear activity
        var clearBtn = document.getElementById('clear-btn');
        clearBtn.addEventListener('click', function(){
            var message = activityBox.querySelectorAll('.activity-msg');
            for(var i = 0; i < message.length; i++){
                 message[i].remove();
            }
        })

        // date
        const now = new Date();

// Day name
document.getElementById('day').textContent = now.toLocaleDateString('en-US', { weekday: 'short' }) + ','; // Wed,

// Date
document.getElementById('date').textContent = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); 
