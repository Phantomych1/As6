document.addEventListener('DOMContentLoaded', () => {

    const getName = id => document.getElementById(id);

    const name = "Your Name";
    const group = "Your Group";
    console.log("--- T0 ---");
    console.log("Name:", name, "| Group:", group);
    
    let str = "Web";
    let num = 42;
    let bool = true;
    let a = 15, b = 5;
    
    console.log("\n--- T1 ---");
    console.log("Sum:", a + b);
    console.log("Prod:", a * b);
    console.log("Diff:", a - b);
    console.log("Quot:", a / b);
    console.log("Concat:", str + " Tech " + num);
    
    const p = getName('content');
    const box = getName('stylebox');
    
    getName('contentbtn').onclick = () => {
        p.textContent = "Content changed!";
    };

    getName('colorbtn').onclick = () => {
        const colors = ['#f0ad4e', '#5bc0de', '#d9534f', '#5cb85c'];
        box.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    };

    getName('sizebtn').onclick = () => {
        let size = parseInt(box.style.fontSize) || 16;
        box.style.fontSize = (size + 2) + 'px';
    };

    const list = getName('list');
    let counter = 3;

    getName('addbtn').onclick = () => {
        const li = document.createElement('li');
        li.textContent = "New Item " + counter++;
        list.appendChild(li);
    };

    getName('removebtn').onclick = () => {
        if (list.lastElementChild) {
            list.removeChild(list.lastElementChild);
            counter--;
            if (counter < 1) counter = 1;
        }
    };

    const mbox = getName('mousebox');
    mbox.onmouseover = () => { mbox.style.backgroundColor = '#007bff'; };
    mbox.onmouseout = () => { mbox.style.backgroundColor = '#6c757d'; };

    getName('keyin').onkeyup = (e) => {
        getName('display').textContent = e.target.value;
    };

    getName('calcbtn').onclick = () => {
        const v1 = parseFloat(getName('num1').value);
        const v2 = parseFloat(getName('num2').value);
        const op = getName('op').value;
        let res;

        if (isNaN(v1) || isNaN(v2)) {
            res = "Invalid input";
        } else {
            switch (op) {
                case 'add': res = v1 + v2; break;
                case 'subtract': res = v1 - v2; break;
                case 'multiply': res = v1 * v2; break;
                case 'divide': 
                    if (v2 === 0) { res = "Zero division"; break; }
                    res = v1 / v2; 
                    break;
                default: res = "Error";
            }
        }
        getName('result').textContent = res;
    };

    const todoList = getName('todolist');
    const taskInput = getName('taskin');
    let tasks = []; 

    const render = () => {
        todoList.innerHTML = ''; 

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            const span = document.createElement('span');
            span.textContent = task.text;
            span.className = 'textspan';
            if (task.completed) span.classList.add('done');
            
            span.onclick = () => {
                tasks[index].completed = !tasks[index].completed;
                render();
            };

            const delBtn = document.createElement('button');
            delBtn.textContent = 'Delete';
            delBtn.className = 'delete';
            delBtn.onclick = () => {
                tasks.splice(index, 1); 
                render();
            };

            li.append(span, delBtn);
            todoList.appendChild(li);
        });
    };

    getName('taskbtn').onclick = () => {
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            taskInput.value = ''; 
            render();
        } else {
             alert("Enter a task.");
        }
    };

    render();
});