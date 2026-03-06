// const NorthSignalRed = document.getElementById("north-red")


// NorthSignalRed.style = "background:black"

// const NorthColors = ["red","orange","green"];

// const NorthSignalOrange = document.getElementById("north-orange")


// NorthSignalOrange.style = "background:black"







// setInterval(()=>{
//     NorthSignal.style = `background:${NorthColors[0]}`
// },5000)



const nr = document.getElementById("north-red")
const sr = document.getElementById("south-red")
const wr = document.getElementById("west-red")
const er = document.getElementById("east-red")
const so = document.getElementById("south-orange")
const wo = document.getElementById("west-orange")
const eo = document.getElementById("east-orange")
const ng = document.getElementById("north-green")
const sg = document.getElementById("south-green")
const eg = document.getElementById("east-green");
const wg = document.getElementById("west-green")
const no = document.getElementById("north-orange")
const SingleSignalTime = 7000;
let timingLog= SingleSignalTime;
const OrangeDelay = 5000;
// let counting=  10;





function runTrafficSignal(){

    setTimeout(() => {
        // runTrafficSignal();e

        NorthActive();
        
;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    ;
setTimeout(()=>{
            northOrange();
            
        },OrangeDelay)
        setTimeout(() => {
            eastActive();
            setTimeout(()=>{
                eastOrange();
            },OrangeDelay)
            setTimeout(() => {
                SouthActive();
                setTimeout(()=>{
                southOrange();
            },OrangeDelay)
                setTimeout(() => {
                    westActive();
                    setTimeout(()=>{
                westOrange();
                runTrafficSignal()
            },OrangeDelay)
                }, SingleSignalTime)
            }, SingleSignalTime)




        }, SingleSignalTime)
    }, 6000)



}

const time = document.getElementById("north-time");


function NorthActive()
{
    
nr.style.background = "rgba(247, 188, 161, 0.73)"
    ng.style.background = "green"
    er.style.background = "red"
    wr.style.background = "red"
    sr.style.background = "red"
}
function SouthActive (){
    sr.style.background = "rgba(247, 188, 161, 0.73)"
    sg.style.background = "green"
    er.style.background = "red"
    wr.style.background = "red"
    nr.style.background = "red"

}
function eastActive(){
    console.log("east");
    er.style.background = "rgba(247, 188, 161, 0.73)"

    eg.style.background = "green"
    sr.style.background = "red"
    wr.style.background = "red"
    nr.style.background = "red"
    

}


function westActive(){
    wr.style.background = "rgba(247, 188, 161, 0.73)"
    wg.style.background = "green"
    sr.style.background = "red"
    er.style.background = "red"
    nr.style.background = "red"

}

function northOrange(){
    no.style.background = "orange"
    ng.style.background ="rgba(136, 255, 112, 0.73)"
    setTimeout(()=>{
        no.style.background = "rgba(255, 241, 118, 0.73)" 
    },1000)

}
function eastOrange(){
    eo.style.background = "orange"
    eg.style.background ="rgba(136, 255, 112, 0.73)"
    setTimeout(()=>{
        eo.style.background = "rgba(255, 241, 118, 0.73)" 
    },1000)

}
function southOrange(){
      so.style.background = "orange"
      sg.style.background ="rgba(136, 255, 112, 0.73)"
    setTimeout(()=>{
        so.style.background = "rgba(255, 241, 118, 0.73)" 
    },1000)

}
function westOrange(){
    wo.style.background = "orange"
    wg.style.background ="rgba(136, 255, 112, 0.73)"
    setTimeout(()=>{
        wo.style.background = "rgba(255, 241, 118, 0.73)" 
        setTimeout(()=>{

            wr.style.background = "red"
        },1000)
    },1000)

}
runTrafficSignal()