const isVowel = ch => "aeiou".includes(ch.toLowerCase());
function getVowels(str){
  const out = [];
  for(const ch of str) if(isVowel(ch)) out.push(ch);
  return out;
}
console.log(getVowels("Waseem Ali")); // ['a','e','e','a','i']
