Assignment Scenarios:

UI Test
1.Search a product (Blue Top)
2.Add product to cart
3.Verify cart contents

API Tests:
GET /api/productsList
POST /api/searchProduct
Negative API validation scenarios

Installation:

Node.js (v18 or higher)
npm
Visual Studio Code (optional)

Project Setup:

Create project folder in VS Code
Add necessory extensions including C# dev kit and playwright 
Update playwright.config.ts

Run specific test: 
npx playwright test tests/postProductSearchAPI.spec.ts

Run with headed mode:
npx playwright test tests/postProductSearchAPI.spec.ts --headed 

Generate Test Report:
npx playwright show-report

Framework:
Playwright
TypeScript
Node.js

