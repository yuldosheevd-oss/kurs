// 2 soniyalik 1080x1920 (Reels) test kompozitsiya yaratadi va saqlaydi
(function () {
  var dir = File($.fileName).parent;
  app.beginSuppressDialogs();
  var proj = app.newProject();
  var comp = proj.items.addComp("ReelsTest", 1080, 1920, 1, 2, 30);
  comp.layers.addSolid([0.1, 0.1, 0.15], "BG", 1080, 1920, 1);
  var t = comp.layers.addText("Motion Agent test");
  var doc = t.property("Source Text").value;
  doc.fontSize = 90; doc.fillColor = [1, 1, 1]; doc.justification = ParagraphJustification.CENTER_JUSTIFY;
  t.property("Source Text").setValue(doc);
  var pos = t.property("Position");
  pos.setValueAtTime(0, [540, 1700]); pos.setValueAtTime(2, [540, 960]);
  proj.save(new File(dir.fsName + "/reels_test.aep"));
  app.endSuppressDialogs(false);
  var f = new File(dir.fsName + "/make_test.done"); f.open("w"); f.write("ok"); f.close();
})();
