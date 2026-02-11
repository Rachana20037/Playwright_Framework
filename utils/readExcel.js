
import xlsx from 'xlsx';
import { resolve } from 'path';

export function getTestData(filePath, sheetName) {
  const absolutePath = resolve('C:/Users/RachanaJaiswar/OneDrive - Applied Cloud Computing/Desktop/Playwright_VS/data/login.xlsx');
  console.log('Resolved file path:', absolutePath);

  try {
    const workbook = xlsx.readFile(absolutePath);
    const worksheet = workbook.Sheets[sheetName];
    return xlsx.utils.sheet_to_json(worksheet);
  } catch (err) {
    console.error('Error reading the file:', err.message);
    return [];
  }
}
















/*
import { resolve } from 'path';
import * as utils from 'xlsx';

function getTestData(filePath, sheetName) {
  const absolutePath = resolve('C:/Users/RachanaJaiswar/OneDrive - Applied Cloud Computing/Desktop/Playwright_VS/data/login.xlsx');
  console.log('Resolved file path:', absolutePath);

  try {
    const workbook = utils.readFile(absolutePath);
    const worksheet = workbook.Sheets[sheetName];
    return utils.utils.sheet_to_json(worksheet);
  } catch (err) {
    console.error('Error reading the file:', err.message);
  }
}

module.exports = { getTestData };
=============================================================================

import * as utils from 'xlsx';
import { resolve } from 'path';

function getTestData(filePath, sheetName) {
  // Resolving the absolute file path dynamically
  const absolutePath = resolve(filePath);
  console.log('Resolved file path:', absolutePath);

  try {
    const workbook = utils.readFile(absolutePath); // Reading the workbook
    const worksheet = workbook.Sheets[sheetName]; // Accessing the specified sheet
    return utils.utils.sheet_to_json(worksheet); // Converting sheet to JSON
  } catch (err) {
    console.error('Error reading the file:', err.message);
  }
}

const filePath = 'C:/Users/RachanaJaiswar/OneDrive - Applied Cloud Computing/Desktop/Playwright_VS/data/login.xlsx';
const sheetName = 'Sheet1';
getTestData(filePath, sheetName);

module.exports = { getTestData };
*/


