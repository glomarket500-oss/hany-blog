/* Vicky Yang — 站点内容清单（每天新增内容只需在这里加一条） */
var VICKY_CONTENT = {
  videos: [
    {
      id: "5OXGBUPWGmM",
      date: "2026-12-24",
      title: { en: "Genuine Sourcing, Recorded", zh: "真实采购现场" },
      desc: {
        en: "A cosmetics and fragrance sourcing project: from sample review to specification confirmation, every step carried out in accordance with the client's requirements.",
        zh: "一段化妆品香水定制采购的真实记录：从看样到规格确认，每一步都按客户要求来做。"
      },
      video: "https://afeng-media-1455467655.cos.ap-guangzhou.myqcloud.com/vicky-videos/5OXGBUPWGmM.mp4",
      poster: "https://afeng-media-1455467655.cos.ap-guangzhou.myqcloud.com/vicky-images/video-poster.jpg",
      tags: {
        en: ["Cosmetics and Fragrance", "Sample Approval", "On-Site Inspection"],
        zh: ["化妆品香水定制", "样品确认", "现场验货"]
      }
      // 可选：如果该视频已根据内容生成文章，取消下面一行注释并填路径，
      // 视频卡片上就会出现「阅读相关文章」入口。
      // article: "articles/xxx.html"
    }
  ],
  articles: [
    {
      slug: "my-first-deal",
      date: "2026-12-24",
      href: "articles/my-first-deal.html",
      title: { en: "My First Order", zh: "我的第一次生意" },
      excerpt: {
        en: "Every business has its first order. Mine taught me the most important lesson of the following twenty years.",
        zh: "每个人都有自己的第一次。我的第一次生意，教会了我后来 20 年最重要的道理。"
      },
      tag: { en: "Experience", zh: "经验分享" }
    }
  ]
};
