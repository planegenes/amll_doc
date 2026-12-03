<script setup>
const palette = ['#e53935', '#fb8c00', '#f9a825', '#43a047', '#00897b', '#1e88e5', '#8e24aa', '#6d4c41', '#546e7a', '#d81b60']

const consonants = [
  { items: [
    { main: 'b', sub: '[p]', example: '巴', reading: 'baa1' },
    { main: 'p', sub: '[pʰ]', example: '怕', reading: 'paa3' },
    { main: 'm', sub: '[m]', example: '媽', reading: 'maa1' },
    { main: 'f', sub: '[f]', example: '花', reading: 'faa1' }
  ] },
  { items: [
    { main: 'd', sub: '[t]', example: '打', reading: 'daa2' },
    { main: 't', sub: '[tʰ]', example: '他', reading: 'taa1' },
    { main: 'n', sub: '[n]', example: '那', reading: 'naa5' },
    { main: 'l', sub: '[l]', example: '啦', reading: 'laa1' }
  ] },
  { items: [
    { main: 'g', sub: '[k]', example: '家', reading: 'gaa1' },
    { main: 'k', sub: '[kʰ]', example: '卡', reading: 'kaa1' },
    { main: 'ng', sub: '[ŋ]', example: '牙', reading: 'ngaa4' },
    { main: 'h', sub: '[h]', example: '蝦', reading: 'haa1' }
  ] },
  { items: [
    { main: 'gw', sub: '[kʷ]', example: '瓜', reading: 'gwaa1' },
    { main: 'kw', sub: '[kʷʰ]', example: '誇', reading: 'kwaa1' },
    { main: 'w', sub: '[w]', example: '蛙', reading: 'waa1' },
    { main: 'z', sub: '[ts]', example: '渣', reading: 'zaa1' }
  ] },
  { items: [
    { main: 'c', sub: '[tsʰ]', example: '叉', reading: 'caa1' },
    { main: 's', sub: '[s]', example: '沙', reading: 'saa1' },
    { main: 'j', sub: '[j]', example: '也', reading: 'jaa5' }
  ] }
]

const vowels = [
  { label: 'aa 组', items: [
    { main: 'aa', example: '渣', reading: 'zaa1' },
    { main: 'aai', example: '齋', reading: 'zaai1' },
    { main: 'aau', example: '嘲', reading: 'zaau1' },
    { main: 'aam', example: '站', reading: 'zaam6' },
    { main: 'aan', example: '讚', reading: 'zaan3' },
    { main: 'aang', example: '掙', reading: 'zaang6' },
    { main: 'aap', example: '集', reading: 'zaap6' },
    { main: 'aat', example: '紮', reading: 'zaat3' },
    { main: 'aak', example: '責', reading: 'zaak3' }
  ] },
  { label: 'a 组', items: [
    { main: 'ai', example: '擠', reading: 'zai1' },
    { main: 'au', example: '周', reading: 'zau1' },
    { main: 'am', example: '斟', reading: 'zam1' },
    { main: 'an', example: '珍', reading: 'zan1' },
    { main: 'ang', example: '增', reading: 'zang1' },
    { main: 'ap', example: '汁', reading: 'zap1' },
    { main: 'at', example: '姪', reading: 'zat6' },
    { main: 'ak', example: '則', reading: 'zak1' }
  ] },
  { label: 'e 组', items: [
    { main: 'e', example: '些', reading: 'se1' },
    { main: 'ei', example: '四', reading: 'sei3' },
    { main: 'eu', example: '掉*', reading: 'deu6' },
    { main: 'em', example: '舐*', reading: 'lem2' },
    { main: 'eng', example: '鄭', reading: 'zeng6' },
    { main: 'ep', example: '夾*', reading: 'gep6' },
    { main: 'ek', example: '石', reading: 'sek6' }
  ] },
  { label: 'i 组', items: [
    { main: 'i', example: '思', reading: 'si1' },
    { main: 'iu', example: '消', reading: 'siu1' },
    { main: 'im', example: '閃', reading: 'sim2' },
    { main: 'in', example: '先', reading: 'sin1' },
    { main: 'ing', example: '升', reading: 'sing1' },
    { main: 'ip', example: '攝', reading: 'sip3' },
    { main: 'it', example: '洩', reading: 'sit3' },
    { main: 'ik', example: '識', reading: 'sik1' }
  ] },
  { label: 'o 组', items: [
    { main: 'o', example: '可', reading: 'ho2' },
    { main: 'oi', example: '開', reading: 'hoi1' },
    { main: 'ou', example: '好', reading: 'hou2' },
    { main: 'on', example: '看', reading: 'hon3' },
    { main: 'ong', example: '康', reading: 'hong1' },
    { main: 'ot', example: '喝', reading: 'hot3' },
    { main: 'ok', example: '學', reading: 'hok6' }
  ] },
  { label: 'u 组', items: [
    { main: 'u', example: '姑', reading: 'gu1' },
    { main: 'ui', example: '杯', reading: 'bui1' },
    { main: 'un', example: '搬', reading: 'bun1' },
    { main: 'ung', example: '冬', reading: 'dung1' },
    { main: 'ut', example: '闊', reading: 'fut3' },
    { main: 'uk', example: '屋', reading: 'uk1' }
  ] },
  { label: 'oe 组', items: [
    { main: 'oe', example: '靴', reading: 'hoe1' },
    { main: 'oeng', example: '香', reading: 'hoeng1' },
    { main: 'oek', example: '腳', reading: 'goek3' }
  ] },
  { label: 'eo 组', items: [
    { main: 'eoi', example: '需', reading: 'seoi1' },
    { main: 'eon', example: '詢', reading: 'seon1' },
    { main: 'eot', example: '摔', reading: 'seot1' }
  ] },
  { label: 'yu 组', items: [
    { main: 'yu', example: '於', reading: 'jyu1' },
    { main: 'yun', example: '冤', reading: 'jyun1' },
    { main: 'yut', example: '月', reading: 'jyut6' }
  ] },
  { label: '独立鼻音', items: [
    { main: 'm', example: '唔', reading: 'm4' },
    { main: 'ng', example: '五', reading: 'ng5' }
  ] }
]
</script>

# 粤语基础

## 概述

粤语的一个音节可分析为**声母、韵腹、韵尾、字调**四种结构成分[^6]。声母与韵尾可有可无，韵腹与字调不可或缺；本文以香港语言学学会「粤拼」（Jyutping, 1993）方案为记音标准。

## 声母：19 个（另有零声母）

粤拼共有 19 个声母[^7]，不含零声母；零声母（如「<ruby>呀<rp>(</rp><rt><Jyutping final="aa" :tone="3" /></rt><rp>)</rp></ruby>」）不标字母，故有的资料计为 20 个[^6]：

<InitialGrid :groups="consonants" :palette="palette" />

注意：**j 发「衣」音**（不是普通话的 j/q/x）[^3]；无翘舌音；b/p、d/t、g/k、gw/kw、z/c 以**送气/不送气**对立，无清浊对立。

## 韵母：粤拼共 56 个（含 m、ng 独立鼻音）

韵腹加韵尾组成粤拼的韵母，共 56 个[^4][^9]；不同资料统计口径为 53～59 个不等（差异在是否计入口语韵与生僻韵）[^5][^3]：

<InitialGrid :groups="vowels" :palette="palette" />

*为口语/生僻韵，剔除后即常见教材 53～54 个之说[^3]；e 组另有 en、et 无常用字。语音特点：**长 aa / 短 a 对立**；鼻音尾 -m/-n/-ng 与入声尾 -p/-t/-k **三对同部位对应**；m、ng 可独立成音节（<ruby>唔<rp>(</rp><rt><Jyutping final="m" :tone="4" /></rt><rp>)</rp></ruby>、<ruby>五<rp>(</rp><rt><Jyutping final="ng" :tone="5" /></rt><rp>)</rp></ruby>）。

## 声调：九声六调

粤语共 9 个声调，但只有 6 个调值——3 个入声调与舒声调调值相同，仅更短促[^1][^2]：

| 序号 | 调类   | 调值        | 调型      | 例字（粤拼） |
| ---- | ------ | ----------- | --------- | ------------ |
| 1    | 阴平   | 55          | 高平      | 番 faan1     |
| 2    | 阴上   | 35          | 高升      | 茄 ke2       |
| 3    | 阴去   | 33          | 中平      | 醬 zoeng3    |
| 4    | 阳平   | 21（或 11） | 低降/低平 | 牛 ngau4     |
| 5    | 阳上   | 13          | 低升      | 腩 naam5     |
| 6    | 阳去   | 22          | 低平      | 麵 min6      |
| 7    | 上阴入 | 5（短促）   | 高平入    | 一 jat1      |
| 8    | 下阴入 | 3（短促）   | 中平入    | 百 baak3     |
| 9    | 阳入   | 2（短促）   | 低平入    | 碟 dip6      |

「<ruby>茄<rp>(</rp><rt><Jyutping initial="k" final="e" :tone="2" /></rt><rp>)</rp></ruby>」口语读（阴上）[^11]；另有两读：文读 ke4（如「<ruby>茄<rp>(</rp><rt><Jyutping initial="k" final="e" :tone="4" /></rt><rp>)</rp>汁<rp>(</rp><rt><Jyutping initial="z" final="ap" :tone="1" /></rt><rp>)</rp></ruby>」）[^6]、「雪<ruby>茄<rp>(</rp><rt><Jyutping initial="g" final="aa" :tone="1" /></rt><rp>)</rp></ruby>」读。

## 调值的音阶标注（近似助记）

五度标调法的 1–5 可近似对应简谱前五个音（1=do、2=re、3=mi、4=fa、5=sol）[^1]；入声三调即促发 sol、mi、re[^2]。但声调是连续**滑音**，并非音乐音阶的跳进，此对应仅为辅助记忆[^8]：

| 调类   | 调值 | 唱名      |
| ------ | ---- | --------- |
| 阴平   | 55   | sol–sol   |
| 阴上   | 35   | mi–sol    |
| 阴去   | 33   | mi–mi     |
| 阳平   | 21   | re–do     |
| 阳上   | 13   | do–mi     |
| 阳去   | 22   | re–re     |
| 上阴入 | 5    | sol（促） |
| 下阴入 | 3    | mi（促）  |
| 阳入   | 2    | re（促）  |

## 声调记忆口诀

**口诀一（六舒声）**：「詩 史 試 時 市 事」[^1]

同类口诀还有「<strong><ruby>三<rp>(</rp><rt><Jyutping initial="s" final="aam" :tone="1" /></rt><rp>)</rp>九<rp>(</rp><rt><Jyutping initial="g" final="au" :tone="2" /></rt><rp>)</rp>四<rp>(</rp><rt><Jyutping initial="s" final="ei" :tone="3" /></rt><rp>)</rp>零<rp>(</rp><rt><Jyutping initial="l" final="ing" :tone="4" /></rt><rp>)</rp>五<rp>(</rp><rt><Jyutping final="ng" :tone="5" /></rt><rp>)</rp>二<rp>(</rp><rt><Jyutping initial="j" final="i" :tone="6" /></rt><rp>)</rp>七<rp>(</rp><rt><Jyutping initial="c" final="at" :tone="1" /></rt><rp>)</rp>八<rp>(</rp><rt><Jyutping initial="b" final="aat" :tone="3" /></rt><rp>)</rp>六<rp>(</rp><rt><Jyutping initial="l" final="uk" :tone="6" /></rt><rp>)</rp></ruby></strong>」[^10]。

## 变调标注

粤语口语中存在变调现象，最常见的为**高升变调**（调值 35，调号 2）。一些词典以 `原调-变调` 的格式标注，表示该字在特定语境下声调发生变化：

| 字 | 原调 | 变调 | 例词 |
| --- | --- | --- | --- |
| 日 | jat**6** | jat**2**（高升） | <ruby>今<rp>(</rp><rt><Jyutping final="am" :tone="1" /></rt><rp>)</rp>日<rp>(</rp><rt><Jyutping final="at" tone="6-2" /></rt><rp>)</rp></ruby> |
| 唔 | m**4** | m**2**（高升） | <ruby>唔<rp>(</rp><rt><Jyutping final="m" tone="4-2" /></rt><rp>)</rp>該<rp>(</rp><rt><Jyutping initial="g" final="oi" :tone="1" /></rt><rp>)</rp></ruby> |
| 话 | waa**6** | waa**2**（高升） | <ruby>笑<rp>(</rp><rt><Jyutping initial="s" final="iu" :tone="3" /></rt><rp>)</rp>话<rp>(</rp><rt><Jyutping final="waa" tone="6-2" /></rt><rp>)</rp></ruby> |

注：此标注法非官方粤拼标准的一部分，仅见于部分词典和教材的变调标记。组件使用时传入字符串格式，如 `tone="6-2"`，定位以原调（第一个数字）为准。

## 附图

**图 1　六调调值轮廓（竖向 · 五度标调 + 唱名）**

![六调调值轮廓](/other-docs/img/cantonese-basics/six-tone-contour.svg)

**图 2　九声横向铺开（底层为音阶横线）**

![九声横向铺开](/other-docs/img/cantonese-basics/nine-tone-horizontal.svg)

---

[^1]: 应届毕业生网. 粤语声调表[EB/OL]. https://www.yjbys.com/edu/yueyu/2954.html.

[^2]: 豆瓣. 粤语声调教程专业版[EB/OL]. https://www.douban.com/note/259625961/.

[^3]: 应届毕业生网. 粤语语音教程[EB/OL]. https://www.yjbys.com/edu/yueyu/296152.html.

[^4]: 香港语言学学会粤语拼音方案[EB/OL]. https://doc.guandang.net/bb6d11a7a73757651bffdc48f-2.html.

[^5]: 粤语韵母表（粤语拼音方案）[EB/OL]. https://doc.guandang.net/bbbb4a63058dfd998470adbc4.html.

[^6]: 香港理工大学. 粤语的声母及韵母[EB/OL]. https://www.docin.com/p-523199282.html.

[^7]: CSDN. 粤语的拼音_粤语拼音对照表[EB/OL]. https://blog.csdn.net/qq_42690512/article/details/139148767.

[^8]: 五度标调法绪论[EB/OL]. https://max.book118.com/html/2017/0317/95758354.shtm.

[^9]: 网易云课堂. 零基础学港式粤语拼音[EB/OL]. https://study.163.com/course/introduction/1005705011.htm.

[^10]: 豆瓣. 番茄醬牛腩面迫客食——粤语九调标准发音顺口溜[EB/OL]. https://www.douban.com/note/109606026/.

[^11]: 搜狗问问. 茄子的粤语怎么说?[EB/OL]. http://wenwen.sogou.com/z/q788384093.htm.
