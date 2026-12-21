use("CompanyDB");

db.createCollection("Employee");

db.Employee.insertMany([
    { name: "Rahul", department: "IT", salary: 60000, joiningYear: 2022 },
    { name: "Aman", department: "HR", salary: 40000, joiningYear: 2021 },
    { name: "Priya", department: "IT", salary: 75000, joiningYear: 2020 },
    { name: "Neha", department: "Finance", salary: 50000, joiningYear: 2023 },
    { name: "Rohit", department: "IT", salary: 90000, joiningYear: 2019 },
    { name: "Anjali", department: "HR", salary: 45000, joiningYear: 2022 }
]);

print("Employee Added:");
db.Employee.insertOne({
    name: "Vikas",
    department: "Finance",
    salary: 55000,
    joiningYear: 2024
});

print("Department Wise Statistics:");
printjson(db.Employee.aggregate([
    {
        $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
            averageSalary: { $avg: "$salary" },
            maximumSalary: { $max: "$salary" }
        }
    }
]).toArray());

print("Top 3 Highest Paid Employees:");
printjson(db.Employee.find().sort({ salary: -1 }).limit(3).toArray());

print("Giving 10% Raise to IT Department:");
db.Employee.updateMany(
    { department: "IT" },
    { $mul: { salary: 1.10 } }
);

print("Updated Employee Records:");
printjson(db.Employee.find().toArray());