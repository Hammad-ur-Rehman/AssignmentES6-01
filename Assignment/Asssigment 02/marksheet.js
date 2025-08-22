const marksheet = {

    Maths: 90,
    English: 80,
    Urdu: 70,
    Science: 60,
    Islamiat: 50,
    Computer: 40,
   
}

 const totalmarks =  marksheet.Maths + marksheet.English + marksheet.Urdu + marksheet.Science + marksheet.Islamiat + marksheet.Computer
 const percentage = totalmarks/600*100
 const grade =  percentage>=80? "A+" :percentage>=70? "A" :percentage>=60? "B" :percentage>=50? "C" :percentage>=40? "D" :"Fail"

 document.write(`<div style="text-align: center; font-family: Arial, sans-serif; margin: 20px;">
 <h2>Student Marksheet</h2>
 Maths: ${marksheet.Maths}<br>
 English: ${marksheet.English}<br>
 Urdu: ${marksheet.Urdu}<br>
 Science: ${marksheet.Science}<br>
 Islamiat: ${marksheet.Islamiat}<br>
 Computer: ${marksheet.Computer}<br>
 <hr style="width: 50%; margin: 10px auto;">
 Total Marks: ${totalmarks}<br>
 Percentage: ${percentage.toFixed(2)}%<br>
 Grade: ${grade}
 </div>`)