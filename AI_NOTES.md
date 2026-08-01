# AI Notes

## 1. Which parts of the code were AI-generated vs written by me

- I used AI (Claude) to get the basic idea and structure of the project - 
  like how to set up app.js, store.js and the routes file. I understood 
  the logic and followed along.
- For README.md also, I took help from AI for what sections to write and 
  how to structure it, then wrote the content myself based on my project.
- The test file (tests/expenses.test.js) I wrote fully by myself, line by 
  line. AI just guided me what each line means and why we need it, but 
  typing and running it was done by me, and I made my own mistakes too 
  while doing it.

## 2. What I tested/validated and why

- Before writing tests, I first tested every endpoint manually using 
  Postman (add expense, get all, filter by category, get total, delete) 
  to make sure the API works properly.
- While testing in Postman, my POST /expenses route was giving 404 error 
  even though the code looked correct. I took AI's help to debug this, 
  and found that an old node server instance was still running in the 
  background from before, so the new code wasn't loading. I used the 
  terminal to kill the old node process and started the server again 
  fresh, which fixed the issue.
- I got another error because of the uuid package - it was using new 
  syntax that Jest could not understand, so tests were failing. I took 
  AI's help and removed the uuid package completely, and used 
  crypto.randomUUID() instead which is already built into Node js. This 
  fixed the problem.
- While writing tests I made a mistake - wrote .setEncoding() instead of 
  .send() by mistake (VS Code autocomplete suggested it and I clicked 
  wrong). Got an error, understood it with AI's help, and fixed it myself.
- I also made a typo in one test - wrote /expense/total instead of 
  /expenses/total, so it was giving 404 error. Found this mistake myself 
  by reading the error and fixed it.
- I ran npm test after every single test I wrote, not just at the end, so 
  that I could catch my mistakes early one by one instead of getting 
  confused later.

## 3. AI suggestions I didn't use, and why

- AI first suggested using the uuid npm package for generating unique ids. 
  I removed it later because it was causing a version conflict with Jest, 
  and used Node's own crypto.randomUUID() instead, so I don't need an 
  extra package.
- Other than that, I followed most of the suggestions AI gave because they 
  made sense to me and I understood them before using. I didn't just 
  copy-paste without checking.