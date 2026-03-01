const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const PORT = process.env.PORT || 9000;

const app = express();
app.use(cors());
app.use(express.json());

let con = mysql.createConnection({
	user : "sql12818458",
	password : "EUpPnth85d",
	host : "sql12.freesqldatabase.com",
	database : "sql12818458"
});

app.post("/save", (req, res) => {
	let sql = "insert into student(name, company, ctc) values(?, ?, ?)";
	let data = [req.body.name, req.body.company, parseFloat(req.body.ctc)];
	con.execute(sql, data, (error, response) => {
		if (error)
				return res.status(500).send(error);
		else
				return res.status(200).send(response);
	});
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
