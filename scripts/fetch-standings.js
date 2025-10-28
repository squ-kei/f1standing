const fetch = require('node-fetch');
const cheerio = require('cheerio');
const fs = require('fs');

(async()=>{
  const wikiUrl='https://en.wikipedia.org/wiki/2025_Formula_One_World_Championship';
  const html=(await fetch(wikiUrl)).text();
  const $=cheerio.load(await html);

  // WDC
  const driverStandings=[];
  $('table.wikitable tbody').first().find('tr').each((i,row)=>{
    const cells=$(row).find('td');
    if(cells.length>=4){
      driverStandings.push({
        position:$(cells[0]).text().trim(),
        driver:$(cells[1]).text().trim(),
        team:$(cells[2]).text().trim(),
        points:$(cells[3]).text().trim()
      });
    }
  });

  // WCC
  const constructorStandings=[];
  $('table.wikitable tbody').eq(1).find('tr').each((i,row)=>{
    const cells=$(row).find('td');
    if(cells.length>=3){
      constructorStandings.push({
        position:$(cells[0]).text().trim(),
        constructor:$(cells[1]).text().trim(),
        points:$(cells[2]).text().trim()
      });
    }
  });

  if(!fs.existsSync('./data')) fs.mkdirSync('./data');
  fs.writeFileSync('./data/standings.json',JSON.stringify({driverStandings,constructorStandings},null,2));
  console.log('✅ Standings updated!');
})();
