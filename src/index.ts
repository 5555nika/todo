// Импортируем стили
import './style.css'

const form = document.querySelector('.form') as HTMLFormElement | null
const input = document.querySelector('.input') as HTMLInputElement | null
const ul = document.querySelector('.card-list') as HTMLUListElement | null
const empty = document.querySelector('.empty') as HTMLLIElement | null

form?.addEventListener('submit', addForm)
ul?.addEventListener('click', del)
ul?.addEventListener('click', edit)

// Вызываем при запуске, чтобы проверить, пуст ли список изначально
checkEmpty()

function checkEmpty () {
    const tasks = ul?.querySelectorAll('.card-items') 
    if (tasks) {
        if (tasks.length === 0) {
            empty?.classList.remove('none')
        } else {
            empty?.classList.add('none')
        }
    }
}

interface Task {
    text: string;
    done: boolean;
}

function save () {
    const tasks: Task[] = []
    document.querySelectorAll('.card-items').forEach(li => {
        const spanValue = li.querySelector('.text')
        if (spanValue) {
            tasks.push({
                text: spanValue.textContent ?? '',
                done: spanValue.classList.contains('text--done')
            })
        }
    })
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

function load () {
    const savedTask = localStorage.getItem('tasks')
    if (savedTask) {                                            
     const tasks: Task[] = JSON.parse(savedTask)
        tasks.forEach(task => {
            ul?.insertAdjacentHTML('beforeend', `
                <li class="card-items">
                    <span class="text ${task.done ? 'text--done' : ''}">${task.text}</span>
                    <div class="btn-group">
                        <button class="btn btn__success"><i class="fa fa-check"></i></button>
                        <button class="btn btn__danger"><i class="fa fa-times"></i></button>
                    </div>
                </li>
                
                `)
        })
    }

}


function addForm (e: Event) {
    e.preventDefault()

    if (!input || !ul) return

    const key = input.value.trim()
    if (key === '') return

    const formHTML = `
        <li class="card-items">
            <span class="text">${key}</span>
            <div class="btn-group">
                <button class="btn btn__success"><i class="fa fa-pencil"></i></button>
                <button class="btn btn__danger"><i class="fa fa-times"></i></button>
            </div>
        </li>
    `
    ul.insertAdjacentHTML('beforeend', formHTML)

    input.value = ''
    input.focus()
    checkEmpty()
    save()
}

function del (e: Event) {
    const target = e.target as HTMLElement | null
    if (target && target.closest('.btn__danger')) {
        const li = target.closest('.card-items')
        if (li) {
            li.remove()
        }
    }
    checkEmpty()
    save()
}

function edit (e: Event) {
    const target = e.target as HTMLElement | null
    if (target && target.closest('.btn__success')) {
        const li = target.closest('.card-items')
        if (li) {
            const span = li.querySelector('.text')
            if (span) {
                span.classList.toggle('text--done')
            }
            save()
        }
    }
}

load()
checkEmpty()
