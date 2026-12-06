const {test,expect}=require("@playwright/test");
test("índice pessoal, quiz, álbum e descarte",async({page})=>{
 await page.goto("/index.html");
 const edition={format:"entre-paginas-v1",title:"Caderno",pages:["A","B"],
   timeline:[["01/01","Primeira",1],["02/01","Segunda",2],["x","erro",99]],
   quiz:[["Qual?","A","B","C",1,"Certo."]]};
 await page.locator("#file").setInputFiles({name:"test.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(edition))});
 await page.locator("#dates summary").click();
 await expect(page.locator("#timeline button")).toHaveCount(2);
 await page.locator("#timeline button").last().click();
 await expect(page.locator("#book p")).toHaveText("B");
 await page.locator("#remember summary").click();
 await page.locator("#answers button").nth(1).click();
 await page.locator("#continue-quiz").click();
 await expect(page.locator("#question")).toContainText("1 de 1");
 await page.locator("#album summary").click();
 await page.locator("#media-pick").setInputFiles(["assets/volume5/book1.webp","assets/volume5/book2.webp"]);
 await page.locator("#newer").click();
 await expect(page.locator("#media-position")).toHaveText("2 de 2");
 await page.locator("#close").click();
 for(const id of ["timeline","question","print","answers"]) await expect(page.locator("#"+id)).toBeEmpty();
});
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
