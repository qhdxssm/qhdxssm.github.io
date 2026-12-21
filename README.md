# 秦皇岛靖铎科技有限公司官网

静态站点，无需安装依赖或构建。直接打开 `index.html`，或在项目根目录运行 `python3 -m http.server 8000`，访问 `http://localhost:8000`。

- `index.html`：首页、主营产品、业务服务和公司介绍。
- `products.html`：产品目录。首页产品链接使用目录中对应的 `article` ID，`data-category` 与筛选按钮的 `data-filter` 对应。
- `site.css`、`site.js`：两页共用的样式、导航、轮播和分类筛选。
- `image/web/`：网页使用的压缩图片和矢量标志。原始照片保留在 `image/`。

修改导航或联系方式时，请同步更新两个页面的页头和页脚，以及产品询价链接。
