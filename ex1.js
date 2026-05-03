let year = Number(prompt("nhập số năm: "));
if((year % 4 === 0) && (year % 100 !== 0)) {
    console.log("năm nhuận");
}
else if ((year % 100 === 0) && (year % 400 === 0)) {
     console.log("năm nhuận");
}
else {
    console.log("năm không nhuận");
}