const {test,expect}=require("@playwright/test");
test("duelo a dois completo e reinício",async({page})=>{
 await page.goto("/index.html");await page.locator("#new-race").click();
 for(let i=0;i<10;i++){
  if(i)await page.locator("#handover").click();
  const [a,op,b,op2,c]=(await page.locator("#sum").innerText()).split(" ");
  const total=(op==="×"?a*b:+a + +b)+(op2==="+"?+c:op2==="−"?-c:0);
  await page.locator("#choices").getByRole("button",{name:String(total),exact:true}).click();
 }
 await expect(page.locator("#race-label")).toHaveText("Empate!");
 await page.locator("#new-race").click();
 await expect(page.locator("#points0")).toContainText("0");
});
