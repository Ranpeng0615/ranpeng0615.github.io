# Ranpeng Qiu 的学术主页

首页直接修改自 gemcollector/gemcollector.github.io 提交 2dcca71e8c8f6c957fc99feba90948e3e06a71c1 的 index.html。布局样式在 yzc_files/style.css。替换 yzc_files/portrait.webp 可更换头像。在 _data/profile_links.yml 填写页首链接地址。Jekyll 生成论文条目与博客。

## 添加论文

将论文的 BibTeX 粘贴到 _bibliography/papers.bib。首页和论文页共用同一份清单，设置 selected = {true} 可将论文列在首页的 Selected Publications 分组，设置 highlight = {true} 可用淡黄色标出代表作，其余论文列在 Other publications 分组，超过五篇时可点 Show more 展开。可用 doi、pdf 和 code 字段附上链接。本地 PDF 放在 assets/pdf/，pdf 字段填写文件名。

缩略媒体放在 `assets/img/publication_preview/`。在条目中用 `preview_poster` 指定封面或论文主图文件名。有短片时设置 `preview_clip`，使用 YouTube 时设置 `youtube_id`。只填 `preview_poster` 会显示静态主图。

## 写博客

在 _posts 下创建 YYYY-MM-DD-slug.md。参考现有示例，在文件开头填写 layout、title 和 date，然后用 Markdown 撰写正文。可以直接替换或删除示例文章。

## 本地运行

安装 Ruby 及 Bundler 后，在项目目录执行以下命令。

```sh
bundle install
bundle exec jekyll serve
```

打开 http://localhost:4000/。执行 `bundle exec jekyll build` 会将静态网站写入 dist。
