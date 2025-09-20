let question_field = document.querySelector('.question')
let answer_button = document.querySelectorAll('.answer')
let container_h3 = document.querySelector('.container_h3')
let container_main = document.querySelector('.main')
let container_start = document.querySelector('.start')
let start_btn = document.querySelector('.start_btn')


function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {  // Цикл проходиться по всіх елементах з кінця до початку
        let j = Math.floor(Math.random() * (i + 1));  // Вибираємо індекс рандомного елемента
        [array[i], array[j]] = [array[j], array[i]] // Міняємо місцями з поточним елементом.
    }
}

function randint(min, max) {
    return Math.round(Math.random() * (max - min) + min)

}
let sings = ['+', '-', '*', '/']

function getRandomSing() {
    return sings[randint(0, 3)]
}

class Question {
    constructor() {
        let a = randint(1, 30)
        let b = randint(1, 30)
        let sign = getRandomSing()
        this.question = `${a} ${sign} ${b}`
        if (sign == '+') {
            this.correct = a + b
        }
        else if (sign == '-') {
            this.correct = a - b
        }
        else if (sign == '*') {
            this.correct = a * b

        }
        else if (sign == '/') {
            this.correct = +(a / b).toFixed(2)
        }
        this.answers = [
            randint(this.correct - 15, this.correct - 1),
            randint(this.correct - 15, this.correct - 1),
            this.correct,
            randint(this.correct + 1, this.correct + 15),
            randint(this.correct + 1, this.correct + 15),
        ]
        shuffle(this.answers)
    }
    display() {
        question_field.innerHTML = this.question

        for (let i = 0; i < answer_button.length; i++) {
            answer_button[i].innerHTML = this.answers[i]

        }
    }
}



let total_answer_given
let correct_answer_given
let current_question

start_btn.addEventListener('click', function () {
    container_main.style.display = 'flex'
    container_start.style.display = 'none'

    current_question = new Question()
    current_question.display()

    total_answer_given = 0
    correct_answer_given = 0

    setTimeout(function () {

        let accuracy = Math.round((correct_answer_given * 100) / total_answer_given)

        container_main.style.display = 'none'
        container_start.style.display = 'flex'
        container_h3.innerHTML = `Ви дали ${correct_answer_given} правильних 
    відповідей із ${total_answer_given}
Точність - ${Math.round(correct_answer_given * 100 / total_answer_given)}%`

        let resultImages = document.querySelector('.ggg')

        if (accuracy < 50) {
            resultImages.src = "img/accuracy_less_50.png";

        } else if (accuracy >= 50 && accuracy <= 70) {
            resultImages.src = "img/accuracy_between_50_70.png";
        } else {
            resultImages.src = "img/accuracy_more_70.png";
        }

    }, 10000)
})





for (let i = 0; i < answer_button.length; i++) {
    answer_button[i].addEventListener('click', function () {
        if (answer_button[i].innerHTML == current_question.correct) {
            correct_answer_given += 1
            answer_button[i].style.background = "#00FF00"
            anime({
                targets: answer_button[i],
                background: "#FFFFFF",
                duration: 500,
                delay: 100,
                easing: "linear"
            })

        }
        else {
            answer_button[i].style.background = "#FF0000"
            anime({
                targets: answer_button[i],
                background: "#FFFFFF",
                duration: 500,
                delay: 100,
                easing: "linear"
            })

        }
        total_answer_given += 1
        current_question = new Question
        current_question.display()
    })
}
