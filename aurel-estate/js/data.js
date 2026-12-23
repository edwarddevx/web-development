const properties = [
['Maison Élysée','Paris','Apartment',890000,3,2,128,1890,'2026-10-24',0],
['The Saint-Germain','Paris','Penthouse',2150000,4,3,210,2021,'2026-11-15',1],
['Milano Signature','Milan','Apartment',740000,2,2,105,2018,'2026-09-12',2],
['Skyline Residence','Milan','Penthouse',1850000,3,3,260,2022,'2026-11-21',3],
['Villa Aurelia','Barcelona','Villa',2450000,5,4,420,2021,'2026-12-03',4],
['Casa Mediterránea','Barcelona','Villa',1320000,4,3,290,2019,'2026-10-16',5],
['Riviera Palace','Monaco','Penthouse',4900000,4,4,380,2020,'2026-11-29',6],
['Monte Carlo Suite','Monaco','Apartment',2800000,3,2,180,2017,'2026-10-30',7],
['Atlantic Residence','Lisbon','Villa',1150000,4,3,310,2023,'2026-12-05',8],
['Casa do Sol','Lisbon','Apartment',580000,2,2,112,2019,'2026-09-25',9],
['Imperial Residence','Vienna','Apartment',960000,3,2,170,1905,'2026-10-18',10],
['Belvedere House','Vienna','Villa',1750000,4,3,340,2018,'2026-11-08',11]
].map((a,i)=>({id:i+1,name:a[0],city:a[1],type:a[2],price:a[3],beds:a[4],baths:a[5],area:a[6],year:a[7],date:a[8],feature:a[9],photos:Array.from({length:4},(_,j)=>`images/p${String(i+1).padStart(2,'0')}-${j+1}.webp`)}));
const cities=['Paris','Milan','Barcelona','Monaco','Lisbon','Vienna'];
const countries={Paris:'France',Milan:'Italy',Barcelona:'Spain',Monaco:'Monaco',Lisbon:'Portugal',Vienna:'Austria'};
const types=['Apartment','Penthouse','Villa'];
const agents=[['Alexander Laurent','founder','agentBio1'],['Sofia Moretti','advisor','agentBio2'],['Daniel Weber','consultant','agentBio3']];
