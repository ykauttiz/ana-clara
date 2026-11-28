const {test,expect}=require("@playwright/test");
const AxeBuilder=require("@axe-core/playwright").default;

for(const width of [390,1440]) {
  test("visual audit and accessibility at "+width+"px",async ({page},info)=>{
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.setViewportSize({width,height:900});
    for(const mode of ["paper","night"]){
      for(const [name,url] of [["home","/index.html"],["arcade","/arcade.html"],["atlas","/atlas.html"]]){
        await page.goto(url);
        const isNight=await page.locator("body").evaluate(el=>el.classList.contains("evening"));
        if(isNight!==(mode==="night"))await page.locator("#theme").click();
        await page.locator("main").waitFor();
        await page.evaluate(async()=>{await Promise.all(Array.from(document.images).map(img=>{img.loading="eager";return img.decode().catch(()=>{});}));});
        await page.screenshot({path:info.outputPath(name+"-"+mode+".png"),fullPage:true,animations:"disabled"});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
        const broken=await page.locator("main img").evaluateAll(images=>images.filter(img=>!img.complete||!img.naturalWidth).map(img=>img.src));
        expect(broken).toEqual([]);
        const audit=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
        await info.attach(name+"-"+mode+"-axe",{body:JSON.stringify(audit.violations,null,2),contentType:"application/json"});
        // Fail on serious/critical findings. Lesser findings remain recorded.
        expect(audit.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
      }
    }
    expect(errors).toEqual([]);
  });
}
test("global reduced motion locks local animation overrides",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/atlas.html");
  await page.locator("#motion").click();
  await expect(page.locator("#pause")).toBeDisabled();
  await page.locator("#motion").click();
  await expect(page.locator("#pause")).toBeEnabled();
  await page.locator("#pause").click();
  await expect(page.locator("html")).toHaveClass(/paused/);
});
test("Home and navigation links meet 44px touch targets at 390px",async({page})=>{
  await page.setViewportSize({width:390,height:900});
  for(const path of ["/index.html","/arcade.html","/atlas.html"]){
    await page.goto(path);
    const home=page.getByRole("navigation").getByRole("link",{name:"Início",exact:true});
    const links=path==="/index.html" ? [home,page.getByRole("link",{name:"Explorar os 16 jogos →",exact:true})] : [home];
    await page.evaluate(()=>document.fonts.ready);
    for(const link of links){
      const box=await link.boundingBox();
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
  }
});
test("voyage supports repeated restarts and route disposal",async({page})=>{
  await page.goto("/arcade.html#g15");
  await page.getByRole("button",{name:"Começar",exact:true}).click();
  for(let i=0;i<5;i++){
    await page.getByRole("button",{name:"Avançar onda"}).click();
    await page.getByRole("button",{name:"Recomeçar",exact:true}).click();
    await expect(page.locator(".voyage-status")).toContainText("0/6");
  }
  await page.getByRole("link",{name:"← Jogos"}).click();
  await expect(page.locator(".tile")).toHaveCount(16);
});

test("os 16 jogos têm controles acessíveis ao começar", async ({page}) => {
  test.setTimeout(120000);
  await page.setViewportSize({width:390,height:844});
  for (let id = 0; id < 16; id++) {
    await page.goto("/arcade.html#g" + id);
    await page.getByRole("button",{name:"Começar",exact:true}).click();
    const audit = await new AxeBuilder({page})
      .withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
    expect(audit.violations.map(v => v.id), "Jogo " + (id + 1)).toEqual([]);
  }
});
