/* 劉備線・鮑娘短事件。只收鮑娘之後即刻進入，三選都去帳中遇刺。
   獨立節點掛接，唔改 pb_sail 舊存檔回聲。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
    {
      id: "pb_salt_night",
      stage: 16,
      year: 208,
      character: "鮑娘",
      title: "鹽車夜至",
      setHere: "jiangling",
      dialogue: "入夜，碼頭靜咗。鮑娘推住鹽車，停喺帳外。車上蓋住一塊粗布，布角沾住鹽霜。佢拍一拍車沿。",
      append: [
        { text: "\n鮑娘：「你叫我留下理鹽。鹽冊我帶埋嚟。夜裡交收，省得日頭底下俾人睇見。」" }
      ],
      choices: [
        opt("請佢入帳交收鹽冊。", {}, null, {
          ending: "liubei_bao_assassinate",
          afterLine: { who: "旁白", text: "鮑娘應一聲，推車入帳。帳簾落下，外面只剩車輪輾過泥地嘅聲。" }
        }),
        opt("叫人帶佢去後院安頓。", {}, null, {
          ending: "liubei_bao_assassinate",
          afterLine: { who: "鮑娘", text: "後院人多。鹽冊要當面交。" }
        }),
        opt("親自出去接佢。", {}, null, {
          ending: "liubei_bao_assassinate",
          afterLine: { who: "旁白", text: "你行出帳外。鮑娘把車停低，揭開粗布一角，話鹽冊就喺底下。" }
        })
      ]
    }
  ]);
})();
