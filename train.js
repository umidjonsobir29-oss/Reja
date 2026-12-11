// D - TASK 
/*Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin *\


function checkContent(str1, str2) {
    return str1.split('').sort().join('') ===
           str2.split('').sort().join('');
}

console.log(checkContent("mitgroup", "gmtiprou")); 
console.log(checkContent("hello", "andy"));       
console.log(checkContent("andy", "dyna"));     


//C - TASK
/*Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
*\

const time = moment().format("h:mm");

class Shop {
  constructor(non = 0, lagmon = 0, cola = 0) {
    this.non = non;
    this.lagmon = lagmon;
    this.cola = cola;
  }

  qoldiq() {
    console.log(
      Hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lagmon, ${this.cola}ta cola mavjud!\n***,
    );
  }

  sotish(product, amount) {
    if (!product  !Number.isInteger(amount)  amount <= 0) {
      console.log(Mahsulot nomi va musbat son kiriting!);
    } else if (["non", "lagmon", "cola"].includes(product)) {
      this[product] -= amount;
      console.log(${time}da ${amount}ta ${product} sotildi!\n***);
      this.qoldiq();
      return;
    } else {
      console.log(Bizda ${product.toUpperCase()} mavjud emas!\n***);
    }
  }

  qabul(product, amount) {
    if (!product  !Number.isInteger(amount)  amount <= 0) {
      console.log(Mahsulot nomi va musbat son kiriting!);
    } else if (["non", "lagmon", "cola"].includes(product)) {
      this[product] += amount;
      console.log(${time}da ${amount}ta ${product} qabul qilindi!\n***);
      this.qoldiq();
      return;
    } else {
      console.log(${product.toUpperCase()}ni qabul qila olmaymiz!\n***);
    }
  }
}

const shop = new Shop(4, 5, 2);

shop.qoldiq();
shop.sotish("non", 3);
shop.qabul("cola", 4);




//B - TASK

/*
Masalani izohi
B - Task
Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
*\
function countDigits(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] >= '0' && str[i] <= '9') {
            count++;
        }
    }

    return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9")); // 7
countDigits("12345");              // 5
countDigits("hello");              // 0
countDigits("a1b2c3");             // 3

//A - TASK

/*
Masalani izohi
A-TASK: 

Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
MASALAN countLetter("e", "engineer") 3ni return qiladi!
*\


let count = 0;

function countLetter(word, letter) {
    for ( let a =0; a < word.length; a++ ) {
        if (word[a] === letter) {
            count++;
        }
    }

    return count;
};
console.log(countLetter("e","engineer"));
console.log(countLetter("a","banana"));
console.log(countLetter("u","vacuum"));
console.log(countLetter("i","training"));







/* console.log("Jack Ma maslahatlari");

const list = [
"yaxshi talaba bo'ling!",  //0-20
"togri boshliq tanlang va ko'proq xato qiling",  //20-30
"ozingizga ishlashni boshlang",  //30-40
"ozingiz kuchli bolgan ishlarni qiling",  //40-50
"yoshlarga investitsiya qiling",  //50-60
"endi dam oling",  //60
] ;

function maslahatBering(a , callback) {
    if(typeof a !== "number") callback("insert a number", null);
    else if (a<=20) callback(null, list[0]);
    else if (a>20 && a<=30) callback(null, list[1]);
    else if (a>30 && a<=40) callback(null, list[2]);
    else if (a>40 && a<=50) callback(null, list[3]);
    else if (a>50 && a<=60) callback(null, list[4]);
    else{
        setTimeout(function() {
            callback(null, list[5]);
        }, 5000);
    }
}

console.log("0");
maslahatBering(70, (err,data) =>{ 
    if(err) console.log("ERROR");
    else{
        console.log("javob:", data);
    }
});
console.log("1"); */



/*console.log("Jack Ma maslahatlari");

const list = [
"yaxshi talaba bo'ling!",  //0-20
"togri boshliq tanlang va ko'proq xato qiling",  //20-30
"ozingizga ishlashni boshlang",  //30-40
"ozingiz kuchli bolgan ishlarni qiling",  //40-50
"yoshlarga investitsiya qiling",  //50-60
"endi dam oling",  //60
] ; */

/*async function maslahatBering(a) {
    if(typeof a !== "number") throw new Error("insert a number");
    else if (a<=20) return list[0];
    else if (a>20 && a<=30) return list[1];
    else if (a>30 && a<=40) return list[2];
    else if (a>40 && a<=50) return list[3];
    else if (a>50 && a<=60) return list[4];
    else{ 
        return new Promise((resolve ,reject) => {
            setTimeout(() => {
                resolve(list[5]);
            }, 7000);
        });
        //return list[5];
    }
} */

console.log("0");
/* then/catch
maslahatBering(56).then(data => {
console.log("javob:", data);
}).catch(err => {
console.log("Error:", err);
}); */

console.log("1");


/*  async/ await
async function run() {
  let javob = await maslahatBering(27);
  console.log("javob:", javob);
  javob = await maslahatBering(75);
  console.log("javob:", javob);
  javob = await maslahatBering(33);
  console.log("javob:", javob);
  javob = await maslahatBering(45);
  console.log("javob:", javob);
}
run(); */


/* function maslahatBering(a , callback) {
    if(typeof a !== "number") callback("insert a number", null);
    else if (a<=20) callback(null, list[0]);
    else if (a>20 && a<=30) callback(null, list[1]);
    else if (a>30 && a<=40) callback(null, list[2]);
    else if (a>40 && a<=50) callback(null, list[3]);
    else if (a>50 && a<=60) callback(null, list[4]);
    else{
        setInterval(function() {
            callback(null, list[5]);
        }, 3000);
    }
};

maslahatBering(83, (err,data) =>{ 
    if(err) console.log("ERROR");
    else{
        console.log("javob:", data);
    }
}); */