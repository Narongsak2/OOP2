type StudentTuple = [string, number];
const studentsList: StudentTuple[]= [ 
    ["JO", 20],
    ["Jane", 85],
    ["Keke", 90],
    ["Dodo", 70],
    ["POW", 100]
];

function checkAndPrintGrades(students: StudentTuple[]){
    students.forEach(student => {
        const name = student[0];
        const score = student[1];
        let grade: string = "";

        if (score >= 90) {
            grade = "A";
        } else if (score >= 80) {
            grade = "B";
        } else if (score >= 70) {
            grade = "C";
        } else if (score >= 60) {
            grade = "D";
        } else if (score >= 50) {
            grade = "E";
        }else {
            grade = "F";
        }
    console.log(`${name} received ${score} and grade ${grade}`);
    });
}
checkAndPrintGrades(studentsList);