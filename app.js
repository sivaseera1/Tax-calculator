function clicked(){
    tax=document.getElementById("tax")

    salary=document.getElementById("salary")

    finalSalary=document.getElementById("handSalary")

    input=document.getElementById("input").value

    inputPer=document.getElementById("percnt").value

    Percentage=Math.floor((inputPer/100)*input)

    tax.innerText=`Salary:${input}`

    salary.innerText=`Tax deduction:${Percentage}`

    finalSalary.innerText=`Take Home:${input-Percentage}`
   
}