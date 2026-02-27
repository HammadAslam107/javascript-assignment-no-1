// AlertName//
document.getElementById("AlertName").onclick= function(){

    alert("Hammad Aslam Awan")

    let statement = 'Hammad Aslam Awan' ;

    document.getElementById("output").innerHTML = statement ;


}

// clear output//
document.getElementById("button").onclick= function(){
    
    document.getElementById("output").innerHTML= "";

}

// clear result//
document.getElementById("button-2").onclick= function(){
    
    document.getElementById("result").innerHTML= "";

}

// Alert number//
document.getElementById("AlertNumber").onclick= function(){
    alert(123)

    let statement = "alert(123)" ;
    document.getElementById("output").innerHTML= statement ;

    document.getElementById("result").innerHTML = "";

}
// Show Variable Names//
document.getElementById("ShowVariableNames").onclick= function(){

    document.getElementById("output").innerHTML= "";
    document.getElementById("result").innerHTML= "";

     let html ="<ul><li>A variable name can't contain any spaces.</li><li>A variable name can contain only letters, numbers, dollar, signs, and underscores.</li><li>Though a variable name can't be any of JavaScript's keywords, it can contain keywords.For example, <code>userAlert</code> and <code>myVar</code> are legal.</li><li>Capital letters are fine, but be careful. Variable names are case sensitive. A <code>rose</code> is not a<code>Rose.</code> If you assign the string \"Floribundas\" to the variable <code>rose</code>, and then ask JavaScriptfor the value assigned to <code>Rose</code>, you'll come up empty.</li></ul>";
    
     document.getElementById("result").innerHTML = html;

}
// ShowcamelCaseExamples//
document.getElementById("ShowcamelCaseExamples").onclick= function(){

    
    document.getElementById("output").innerHTML= "";
    document.getElementById("result").innerHTML= "";

    let html ="<ul><li>User</li><li>UserResponces</li><li>UserResponcesTime</li><li>UserResponcesTimeLimit</li></ul>";
     
    document.getElementById("result").innerHTML= html;

}
// sum 2 number//
document.getElementById("Sum2Numbers").onclick=  function(){

    document.getElementById("output").innerHTML= "";
    document.getElementById("result").innerHTML= "";

    let num1=10;
    let num2=20;
    let sum= num1 + num2;
    
    document.getElementById("output").innerHTML= " let num1= " + num1 + ";<br> let num2= " + num2 + ";<br> let sum= num1 + num2";
    document.getElementById("result").innerHTML= "<p>" + sum + "</p>" ;

}
// subtract 2 number//
document.getElementById("Subtract2Numbers").onclick=  function(){

    document.getElementById("output").innerHTML= "";
    document.getElementById("result").innerHTML= "";

    let num1=30;
    let num2=20;
    let sum= num1 - num2;
    
    document.getElementById("output").innerHTML= " let num1= " + num1 + ";<br> let num2= " + num2 + ";<br> let sum= num1 - num2";
    document.getElementById("result").innerHTML= "<p>" + sum + "</p>" ;

}
// multiply 2 number//
document.getElementById("Multiply2Numbers").onclick=  function(){

    document.getElementById("output").innerHTML= "";
    document.getElementById("result").innerHTML= "";

    let num1=30;
    let num2=20;
    let sum= num1 * num2;
    
    document.getElementById("output").innerHTML= " let num1= " + num1 + ";<br> let num2= " + num2 + ";<br> let sum= num1 * num2";
    document.getElementById("result").innerHTML= "<p>" + sum + "</p>" ;

}
// dividing 2 number//
document.getElementById("Divide2Numbers").onclick=  function(){

    document.getElementById("output").innerHTML= "";
    document.getElementById("result").innerHTML= "";

    let num1=30;
    let num2=10;
    let sum= num1 / num2;
    
    document.getElementById("output").innerHTML= " let num1= " + num1 + ";<br> let num2= " + num2 + ";<br> let sum= num1 / num2";
    document.getElementById("result").innerHTML= "<p>" + sum + "</p>" ;

}
// Calculate some Number//
document.getElementById("CalculateSomeNumbers").onclick= function(){
   
    
   let total = 36/6*3+2**4-(3+5);

   let statement = "36/6*3+2**4-(3+5)" ;
   document.getElementById("output").innerHTML= statement ;
   document.getElementById("result").innerHTML =    "<p>" + total + "</p>" ;

}
