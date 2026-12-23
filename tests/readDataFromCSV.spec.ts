import { parse } from "csv-parse/sync";
import { readFileSync } from "fs";
let csvData = parse(readFileSync("data/loginLF.csv"))
console.log(csvData)