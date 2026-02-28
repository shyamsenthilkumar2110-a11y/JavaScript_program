// Required input statements
const readline = require("readline");

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// display
console.log("\t1.calculator..");
console.log("\t2.exit..");

r1.question("Enter choice 1 or 2 : ", function(choice){

    if (choice === "2") {
        console.log("exit confirmed...");
        r1.close();
        return;
    }

    if (choice === "1") {

        r1.question("enter the calculation : ", function(input){

            try {

                let numbers = input.split(/[\+\-\*\/%]/).map(Number);
                let operators = input.match(/[\+\-\*\/%]/g);

                if (!operators) {
                    console.log("Result :", numbers[0]);
                    r1.close();
                    return;
                }

                // Step 1: * / %
                for (let i = 0; i < operators.length; i++) {

                    if (operators[i] === "*" || operators[i] === "/" || operators[i] === "%") {

                        let result;

                        if (operators[i] === "*")
                            result = numbers[i] * numbers[i + 1];

                        else if (operators[i] === "/")
                            result = numbers[i] / numbers[i + 1];

                        else
                            result = numbers[i] % numbers[i + 1];

                        numbers.splice(i, 2, result);
                        operators.splice(i, 1);
                        i--;
                    }
                }

                // Step 2: + -
                let finalresult = numbers[0];

                for (let i = 0; i < operators.length; i++) {

                    if (operators[i] === "+")
                        finalresult += numbers[i + 1];
                    else
                        finalresult -= numbers[i + 1];
                }

                console.log("Result :", finalresult);

            } catch {
                console.log("Invalid expression");
            }

            r1.close();
        });

    } else {
        console.log("Invalid choice");
        r1.close();
    }

});