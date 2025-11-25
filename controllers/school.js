const { log } = require("console");
const fs = require("fs");
const student = [
  { fName: "Shira", lName: "Choen", id: "11", class: 12, age: 18, avg: 100 },
  { fName: "Yael", lName: "Malka", id: "22", class: 14, age: 20, avg: 70 },
  { fName: "Michal", lName: "Levi", id: "33", class: 13, age: 19, avg: 85 },
  { fName: "Naama", lName: "Kaplan", id: "44", class: 10, age: 12, avg: 80 },
  { fName: "Hadas", lName: "Beker", id: "55", class: 11, age: 16, avg: 95 },
];

exports.getClassStudentsDetails = (req, res) => {
  res.send(student);
};
exports.getNameHadas = (req, res) => {
  const result = student.filter((f) => f.fName == "Hadas");
  res.send(result);
};
exports.AddStudent = (req, res) => {
  student.push(req.body);
  res.send(student);
};
exports.HasAvgIs100 = (req, res) => {
  const result = "No Found This Student";
  const resArr = student.filter((f) => f.avg == 100);
  if (resArr != null) res.send(resArr);
  else res.send(result);
};
//למה זה עובד רק כאשר יש להם אותו שם fName
exports.DeleteName = (req, res) => {
  const { fName } = req.params;
  const newSt = student.filter((f) => f.fName !== fName);
  res.send(newSt);
};
exports.updateAvgByName = (req, res) => {
  const { fName } = req.params;
  const change = student.find((f) => f.fName === fName);
  if (!change) return res.send("Student not found");
  change.avg = 90;
  res.send(student);
};

// צרי פונקציה שמדפיסה לקובץ את רשימת התלמידים – את הקובץ תצרי בתוך תקייה בשם
// studentsFiles ע"י פונקציה מfs
try {
  fs.writeFileSync("student.pdf", student.map(s => `fName:${s.fName},lName:${s.lName},age${s.age},avg:${s.avg},id${s.id},class${s.class}`).join("\n"));
  console.log("succedd");
} catch (err) {
  console.log("erorr");
}
// צרי פונקציה שמחזירה למשתמש את התוכן של הקובץ.
fs.readFile('student.pdf','utf8',(err,data)=>{
if(err)
    console.log("erorr")
console.log("succedd in read file");
})

