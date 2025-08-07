let hoursNum = document.querySelector('.hours')
let minutesNum = document.querySelector('.minutes')
let secondsNum = document.querySelector('.seconds')


let sec = document.querySelector('.s');
let min = document.querySelector('.m');
let hour = document.querySelector('.h');

function clock() {

    let time = new Date();

    let hours = time.getHours() * 30;
    let minutes = time.getMinutes() * 6;
    let seconds = time.getSeconds() * 6;

    hour.style = `transform: rotate(${hours}deg)`;
    min.style = `transform: rotate(${minutes}deg)`;
    sec.style = `transform: rotate(${seconds}deg)`;


    hoursNum.innerHTML = time.getHours();
    minutesNum.innerHTML = time.getMinutes();
    secondsNum.innerHTML = time.getSeconds();


    setTimeout(() => clock(), 1000);
}

clock();

const tabsItem = document.querySelectorAll('.tabsItem');
const tabsContentItem = document.querySelectorAll('.tabsContentItem');


for (let i = 0; i < tabsItem.length; i++) {
    tabsItem[i].addEventListener('click', function () {

        for (let x = 0; x < tabsItem.length; x++) {
            tabsItem[x].classList.remove('active')
            tabsContentItem[x].classList.remove('active')

        }

        tabsItem[i].classList.add('active')
        tabsContentItem[i].classList.add('active')
    })

}

let stopwatch__hours = document.querySelector('.stopwatch__hours');
let stopwatch__minutes = document.querySelector('.stopwatch__minutes');
let stopwatch__seconds = document.querySelector('.stopwatch__seconds');
let stopwatch__milseconds = document.querySelector('.stopwatch__milseconds');
let stopwatch__btn = document.querySelector('.stopwatch__btn');

stopwatch__btn.addEventListener('click', function () {
    if (this.innerHTML == 'start') {
        this.innerHTML = 'stop';
        let i = 0;
        secundomer(this, i);
    } else if (this.innerHTML == 'stop') {
        this.innerHTML = 'clear';
    } else {
        this.innerHTML = 'start';
        stopwatch__hours.innerHTML = 0;
        stopwatch__minutes.innerHTML = 0;
        stopwatch__seconds.innerHTML = 0;
        stopwatch__milseconds.innerHTML = 0;
    }
});

function secundomer(btn, i) {
    if (btn.innerHTML == 'stop') {
        i++;

        stopwatch__milseconds.innerHTML = i;

        if (i == 100) {
            i = 0;
            stopwatch__milseconds.innerHTML = 0;

            stopwatch__seconds.innerHTML = Number(stopwatch__seconds.innerHTML) + 1;

            if (Number(stopwatch__seconds.innerHTML) == 60) {
                stopwatch__seconds.innerHTML = 0;
                stopwatch__minutes.innerHTML = Number(stopwatch__minutes.innerHTML) + 1;

                if (Number(stopwatch__minutes.innerHTML) == 60) {
                    stopwatch__minutes.innerHTML = 0;
                    stopwatch__hours.innerHTML = Number(stopwatch__hours.innerHTML) + 1;
                }
            }
        }

        setTimeout(() => secundomer(btn, i), 10); 
    }
}
