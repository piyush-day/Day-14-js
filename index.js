// function clock(){
//     let date = new Date();
//     var h = date.getHours();
//     var m = date.getMinutes();
//     var s = date.getSeconds();
//     let ampm = h >= 12 ? " PM " : " AM " 
//     h = h % 12;
//     h = h ? h: 12;
//     let time = h + ":" + m + ":" + s + " " + ampm;
    
//     setTimeout(() => {
//         clock();

//     }, 1000);
    
//     document.getElementById("Myclock").innerHTML = time;
// }

// clock();

 
 function change() {
    let ele = document.getElementById("newOne");
    ele.style.backgroundImage = URL('https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500');
 }   