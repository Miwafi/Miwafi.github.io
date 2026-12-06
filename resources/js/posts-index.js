/* WafiLog 文章索引（唯一数据源）
 * 新增/修改文章只需编辑此文件，主页与归档页会自动更新。
 * 注意：只收录实际存在文章页面的条目，避免出现死链。
 * 字段：date（YYYY-MM-DD）、title、url、category、minutes（预计阅读）、excerpt（主页摘要）
 */
window.WAFILOG_POSTS = [
  {
    date: "2026-08-15",
    title: "INTERLOPER ARG解析",
    url: "/2026/08/15/INTERLOPER/",
    category: "ARG 解析",
    minutes: 25,
    excerpt: "一个以 Source 引擎本身为舞台的 Alternate Reality Game（ARG）。它的\"超自然现象\"不是发生在游戏剧情里，而是发生在引擎的 demo 录制、地图编译、模型加载这些底层机制中。整个谜团围绕一个核心命题展开：Source 引擎的\"虚空（Void）\"一直在静默地记录和存储所有玩家的记忆。"
  },
  {
    date: "2026-07-27",
    title: "起源引擎静态光照的技术实现",
    url: "/2026/07/27/SourceVRAD/",
    category: "技术调查",
    minutes: 8,
    excerpt: "2004年，Valve发布了《半条命2》。其画面表现令人惊叹——这些静态场景中的光照并非实时计算得出，而是由名为 VRAD 的命令行工具在编译阶段预先烘焙进去的。本文深入探索 VRAD 的技术原理，从辐射度算法到光子映射，揭示起源引擎光影背后的秘密。"
  }
];

/* 按日期倒序返回（新文章在前） */
window.WAFILOG_POSTS_SORTED = window.WAFILOG_POSTS.slice().sort(function (a, b) {
  return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
});

/* 提取去重后的年月列表（如 "2026-08"），倒序 */
window.WAFILOG_MONTHS = (function (posts) {
  var seen = {};
  var months = [];
  posts.forEach(function (p) {
    var ym = p.date.slice(0, 7);
    if (!seen[ym]) { seen[ym] = true; months.push(ym); }
  });
  return months;
})(window.WAFILOG_POSTS_SORTED);
