// 1. Hämta DOM-element
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const errorMessage = document.getElementById('error-message');
const counterInfo = document.getElementById('counter-info');

// 2. Räknare för uppgifter
let totalTasks = 0;
let completedTasks = 0;

// Hjälpfunktion för att uppdatera räknartexten
function updateCounters() {
    counterInfo.textContent = `Totalt: ${totalTasks} | Klara: ${completedTasks}`;

}

// 3. Formulärhantering
todoForm.addEventListener('submit', function(event) {
    // TODO 1: Förhindra standardbeteendet vid formulärskickning

    event.preventDefault();

    // TODO 2: Hämta texten från todoInput och rensa från inledande/avslutande mellanslag (.trim())

    let toDoText = todoInput.value.trim();

    // TODO 3: Validera inmatningen. Om fältet är tomt:

    if(toDoText === "") {
        errorMessage.textContent = "Du måste skriva en task!";
        return;
    }
    // - Visa ett felmeddelande i errorMessage
    // - Avbryt funktionen (return)

    // TODO 4: Rensa felmeddelandet i errorMessage om inmatningen var giltig

    errorMessage.textContent = "";

    // TODO 5: Skapa ett nytt <li>-element med document.createElement() och ge det klassen 'todo-item'

    const li = document.createElement('li');

    li.classList.add('todo-item');

    // TODO 6: Skapa ett <span>-element för uppgiftstexten, sätt dess textContent och lägg till en klickhändelse:
    const isCompleted = li.classList.toggle('completed');
    const span = document.createElement('span');
    span.textContent = toDoText;

    span.addEventListener('click', function() {

        if(isCompleted) {
            completedTasks++;
        } else {
            completedTasks--;
        }
        updateCounters();
    })

    // - När användaren klickar på span-elementet: växla klassen 'completed' på li-elementet (classList.toggle)
    // - Uppdatera completedTasks och anropa updateCounters()

    // TODO 7: Skapa en "Ta bort"-knapp (<button>):

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Ta bort";
    deleteBtn.classList.add('btn-delete');

    deleteBtn.addEventListener('click', function() {

        if(li.classList.contains('completed')){
            completedTasks--;
        }

        li.remove();
        totalTasks--;

        updateCounters();
    });

    // - Ge knappen texten "Ta bort" och klassen 'btn-delete'
    // - Lägg till en klickhändelse som raderar li-elementet från DOM (li.remove())
    // - Minska räknarna (totalTasks samt completedTasks om den var markerad som klar) och anropa updateCounters()

    // TODO 8: Koppla ihop elementen:

    li.appendChild(span);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);


    // - Lägg till span och deleteBtn i li-elementet (appendChild)
    // - Lägg till li-elementet i todoList (appendChild)

    // TODO 9: Öka totalTasks, anropa updateCounters() och rensa inmatningsfältet (todoInput.value = '')

    totalTasks++;
    updateCounters();
    todoInput.value = '';




});