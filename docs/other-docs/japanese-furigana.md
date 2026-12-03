# 日语注音规则

为日语歌词、人名、地名等标注注音时，罗马字（Romaji）是最常用的方案之一。本文介绍日语注音的基础——五十音图（平假名、片假名各一份）及其罗马字标注；罗马字拼写遵循 [《罗马字的拼写法》](/appendix/romaji-tsuzuri) 一文整理的 2025 年内阁告示第 4 号新标准[^1][^2]，即以黑本式拼写为基准（`shi`、`chi`、`tsu`、`fu`、`ji` 等）。

<script setup>
const palette = ['#e53935', '#fb8c00', '#f9a825', '#43a047', '#00897b', '#1e88e5', '#8e24aa', '#6d4c41', '#546e7a', '#d81b60']

const hiraganaHeader = ['あ段', 'い段', 'う段', 'え段', 'お段']
const katakanaHeader = ['ア段', 'イ段', 'ウ段', 'エ段', 'オ段']

const hiraganaGroups = [
  { label: 'あ行', items: [
    { main: 'あ', sub: 'a' }, { main: 'い', sub: 'i' }, { main: 'う', sub: 'u' },
    { main: 'え', sub: 'e' }, { main: 'お', sub: 'o' }
  ] },
  { label: 'か行', items: [
    { main: 'か', sub: 'ka' }, { main: 'き', sub: 'ki' }, { main: 'く', sub: 'ku' },
    { main: 'け', sub: 'ke' }, { main: 'こ', sub: 'ko' }
  ] },
  { label: 'さ行', items: [
    { main: 'さ', sub: 'sa' }, { main: 'し', sub: 'shi' }, { main: 'す', sub: 'su' },
    { main: 'せ', sub: 'se' }, { main: 'そ', sub: 'so' }
  ] },
  { label: 'た行', items: [
    { main: 'た', sub: 'ta' }, { main: 'ち', sub: 'chi' }, { main: 'つ', sub: 'tsu' },
    { main: 'て', sub: 'te' }, { main: 'と', sub: 'to' }
  ] },
  { label: 'な行', items: [
    { main: 'な', sub: 'na' }, { main: 'に', sub: 'ni' }, { main: 'ぬ', sub: 'nu' },
    { main: 'ね', sub: 'ne' }, { main: 'の', sub: 'no' }
  ] },
  { label: 'は行', items: [
    { main: 'は', sub: 'ha' }, { main: 'ひ', sub: 'hi' }, { main: 'ふ', sub: 'fu' },
    { main: 'へ', sub: 'he' }, { main: 'ほ', sub: 'ho' }
  ] },
  { label: 'ま行', items: [
    { main: 'ま', sub: 'ma' }, { main: 'み', sub: 'mi' }, { main: 'む', sub: 'mu' },
    { main: 'め', sub: 'me' }, { main: 'も', sub: 'mo' }
  ] },
  { label: 'や行', items: [
    { main: 'や', sub: 'ya' }, { empty: true }, { main: 'ゆ', sub: 'yu' },
    { empty: true }, { main: 'よ', sub: 'yo' }
  ] },
  { label: 'ら行', items: [
    { main: 'ら', sub: 'ra' }, { main: 'り', sub: 'ri' }, { main: 'る', sub: 'ru' },
    { main: 'れ', sub: 're' }, { main: 'ろ', sub: 'ro' }
  ] },
  { label: 'わ行', items: [
    { main: 'わ', sub: 'wa' }, { main: 'ゐ', sub: 'wi' }, { empty: true },
    { main: 'ゑ', sub: 'we' }, { main: 'を', sub: 'o' }
  ] }
]

const katakanaGroups = [
  { label: 'ア行', items: [
    { main: 'ア', sub: 'a' }, { main: 'イ', sub: 'i' }, { main: 'ウ', sub: 'u' },
    { main: 'エ', sub: 'e' }, { main: 'オ', sub: 'o' }
  ] },
  { label: 'カ行', items: [
    { main: 'カ', sub: 'ka' }, { main: 'キ', sub: 'ki' }, { main: 'ク', sub: 'ku' },
    { main: 'ケ', sub: 'ke' }, { main: 'コ', sub: 'ko' }
  ] },
  { label: 'サ行', items: [
    { main: 'サ', sub: 'sa' }, { main: 'シ', sub: 'shi' }, { main: 'ス', sub: 'su' },
    { main: 'セ', sub: 'se' }, { main: 'ソ', sub: 'so' }
  ] },
  { label: 'タ行', items: [
    { main: 'タ', sub: 'ta' }, { main: 'チ', sub: 'chi' }, { main: 'ツ', sub: 'tsu' },
    { main: 'テ', sub: 'te' }, { main: 'ト', sub: 'to' }
  ] },
  { label: 'ナ行', items: [
    { main: 'ナ', sub: 'na' }, { main: 'ニ', sub: 'ni' }, { main: 'ヌ', sub: 'nu' },
    { main: 'ネ', sub: 'ne' }, { main: 'ノ', sub: 'no' }
  ] },
  { label: 'ハ行', items: [
    { main: 'ハ', sub: 'ha' }, { main: 'ヒ', sub: 'hi' }, { main: 'フ', sub: 'fu' },
    { main: 'ヘ', sub: 'he' }, { main: 'ホ', sub: 'ho' }
  ] },
  { label: 'マ行', items: [
    { main: 'マ', sub: 'ma' }, { main: 'ミ', sub: 'mi' }, { main: 'ム', sub: 'mu' },
    { main: 'メ', sub: 'me' }, { main: 'モ', sub: 'mo' }
  ] },
  { label: 'ヤ行', items: [
    { main: 'ヤ', sub: 'ya' }, { empty: true }, { main: 'ユ', sub: 'yu' },
    { empty: true }, { main: 'ヨ', sub: 'yo' }
  ] },
  { label: 'ラ行', items: [
    { main: 'ラ', sub: 'ra' }, { main: 'リ', sub: 'ri' }, { main: 'ル', sub: 'ru' },
    { main: 'レ', sub: 're' }, { main: 'ロ', sub: 'ro' }
  ] },
  { label: 'ワ行', items: [
    { main: 'ワ', sub: 'wa' }, { main: 'ヰ', sub: 'wi' }, { empty: true },
    { main: 'ヱ', sub: 'we' }, { main: 'ヲ', sub: 'o' }
  ] }
]

/** 外来语用假名：第 1 表（常用），片假名 / 罗马字 / 平假名 */
const gaikokugoDaiichi = [
  { label: 'シェ・チェ・ジェ', items: [
    { main: 'シェ', sub: 'she', example: 'しぇ' },
    { main: 'チェ', sub: 'che', example: 'ちぇ' },
    { main: 'ジェ', sub: 'je', example: 'じぇ' }
  ] },
  { label: 'ツァ行', items: [
    { main: 'ツァ', sub: 'tsa', example: 'つぁ' },
    { main: 'ツェ', sub: 'tse', example: 'つぇ' },
    { main: 'ツォ', sub: 'tso', example: 'つぉ' }
  ] },
  { label: 'ティ・ディ・デュ', items: [
    { main: 'ティ', sub: 'ti', example: 'てぃ' },
    { main: 'ディ', sub: 'di', example: 'でぃ' },
    { main: 'デュ', sub: 'dyu', example: 'でゅ' }
  ] },
  { label: 'ファ行', items: [
    { main: 'ファ', sub: 'fa', example: 'ふぁ' },
    { main: 'フィ', sub: 'fi', example: 'ふぃ' },
    { main: 'フェ', sub: 'fe', example: 'ふぇ' },
    { main: 'フォ', sub: 'fo', example: 'ふぉ' }
  ] }
]

/** 外来语用假名：第 2 表（细分），片假名 / 罗马字 / 平假名 */
const gaikokugoDaini = [
  { label: 'ウィ・ウェ・ウォ', items: [
    { main: 'ウィ', sub: 'wi', example: 'うぃ' },
    { main: 'ウェ', sub: 'we', example: 'うぇ' },
    { main: 'ウォ', sub: 'wo', example: 'うぉ' }
  ] },
  { label: 'ヴァ行', items: [
    { main: 'ヴァ', sub: 'va', example: 'ゔぁ' },
    { main: 'ヴィ', sub: 'vi', example: 'ゔぃ' },
    { main: 'ヴ', sub: 'vu', example: 'ゔ' },
    { main: 'ヴェ', sub: 've', example: 'ゔぇ' },
    { main: 'ヴォ', sub: 'vo', example: 'ゔぉ' }
  ] },
  { label: 'イェ・ツィ・トゥ・ドゥ', items: [
    { main: 'イェ', sub: 'ye', example: 'いぇ' },
    { main: 'ツィ', sub: 'tsi', example: 'つぃ' },
    { main: 'トゥ', sub: 'tu', example: 'とぅ' },
    { main: 'ドゥ', sub: 'du', example: 'どぅ' }
  ] },
  { label: 'テュ・フュ・ヴュ', items: [
    { main: 'テュ', sub: 'tyu', example: 'てゅ' },
    { main: 'フュ', sub: 'fyu', example: 'ふゅ' },
    { main: 'ヴュ', sub: 'vyu', example: 'ゔゅ' }
  ] },
  { label: 'クァ行・グァ', items: [
    { main: 'クァ', sub: 'kwa', example: 'くぁ' },
    { main: 'クィ', sub: 'kwi', example: 'くぃ' },
    { main: 'クェ', sub: 'kwe', example: 'くぇ' },
    { main: 'クォ', sub: 'kwo', example: 'くぉ' },
    { main: 'グァ', sub: 'gwa', example: 'ぐぁ' }
  ] }
]
</script>

## 平假名五十音图

<InitialGrid :groups="hiraganaGroups" :header="hiraganaHeader" :palette="palette" />

五十音图共 10 行（あ行～わ行）、5 段（あ段～お段）。表中挖空的格子表示该位置没有对应的假名。

## 片假名五十音图

<InitialGrid :groups="katakanaGroups" :header="katakanaHeader" :palette="palette" />

片假名与平假名一一对应，主要用于书写外来语、拟声词、强调等，注音规则完全相同。

## 五十音图要点

### 拨音

五十音图之外还有拨音「ん / ン」，罗马字一律写作 `n`，不因后续音素变化（如「乾杯」→ `kanpai`）[^1]。旧黑本式曾在 `b`、`m`、`p` 前将「ん」写作 `m`（如 `Shimbashi`、`kampai`），该写法已被新标准废除，一律统一为 `n`[^1]。

### 促音

促音（つまる音）「っ / ッ」在罗马字中通过重复后续子音字来表示；子音字为两个字母时，重复第一个字母（`sh` 重复 `s`，`ch` 重复 `c`）：

- 雑誌（ざっし）→ `zasshi`
- 鉄板（てっぱん）→ `teppan`
- 日直（にっちょく）→ `nicchoku`
- 薬局（やっきょく）→ `yakkyoku`

黑本式中「っち」写作 `tch`（如 `nitchoku`）的例外已被新标准废除，统一为 `cch`（`nicchoku`），与训令式一样遵循「重复后续子音字第一字母」的简单规则[^1]。

### 长音

长音（長音）表示母音拉长一拍，新标准允许「符号方式」（母音字上加长音符号「¯」，如 `kāsan`）与「双母音方式」（母音字双写，如 `kaasan`）两种写法并存[^1]。本页标注注音时**统一采用双写（双母音）方式**，不使用特殊符号、便于输入：

- 母さん（かあさん）→ `kaasan`
- しいたけ → `shiitake`
- 十五夜（じゅうごや）→ `juugoya`
- 姉さん（ねえさん）→ `neesan`
- 平成（へいせい）→ `Heisei`
- 東北（とうほく）→ `Touhoku`

双母音方式按现代假名遣书写，如「大雨」→ `ooame`、「王様」→ `ousama`[^1]。

### 音的切分

注音中不使用撇号，音节间的切分遵循以下规则：

- **基本规则**：每个假名的罗马字之后加一个半角空格。
- **例外**：
  - 拨音「ん」（罗马字 `n`）前不加空格，`n` 与前一假名连写
  - 促音「っ」（重复子音）后不加空格，重复子音与后一假名连写
  - 长音双写（同一母音连续）的母音字之间可以不加空格

| 词 | 假名分解 | 罗马字 | 说明 |
| --- | --- | --- | --- |
| 小唄（こうた） | こ + う + た | `ko u ta` | 独立音节，每假名后加空格 |
| 子牛（こうし） | こ + う + し | `ko u shi` | 同上 |
| 単位（たんい） | た + ん + い | `tan i` | 拨音ん前不加空格 |
| 船員（せんいん） | せ + ん + い + ん | `sen in` | 拨音各与前假名连写 |
| 雑誌（ざっし） | ざ + っ + し | `za sshi` | 促音っ后不加空格 |
| 鉄板（てっぱん） | て + っ + ぱ + ん | `te ppan` | 促音后 + 拨音前 |
| 日直（にっちょく） | に + っ + ちょ + く | `ni ccho ku` | 促音っ后 cch 连写 |
| 母さん（かあさん） | か + あ + さ + ん | `kaa san` / `ka a san` | 长音中可加可不加 |
| 東北（とうほく） | と + う + ほ + く | `tou ho ku` / `to u ho ku` | 长音中可加可不加 |
| しいたけ | し + い + た + け | `shii ta ke` / `shi i ta ke` | 长音中可加可不加 |
| 十五夜（じゅうごや） | じゅ + う + ご + や | `juu go ya` / `ju u go ya` | 长音中可加可不加 |
| 園遊会（えんゆうかい） | え + ん + ゆ + う + か + い | `en yuu ka i` / `en yu u ka i` | 拨音+长音+母音连续非长音 |

### 旧假名「ゐ・ゑ」

わ行中的「ゐ・ゑ」是旧假名，对应罗马字 `wi`・`we`。现代假名遣已将二者分别并入「い・え」，不再日常使用，仅见于历史文献、人名等场合[^1]。

### 罗马字遵循新标准

- 采用黑本式拼写：`し → shi`、`ち → chi`、`つ → tsu`、`ふ → fu`、`じ → ji`[^1]。
- 助词「を」写作 `o`[^1]。
- 浊音（が行、ざ行等）、拗音（きゃ、しゃ等）以及长音、促音等特殊拍的拼写同样遵循新标准，详见 [《罗马字的拼写法》](/appendix/romaji-tsuzuri)。

## 外来语用假名

日语中原本没有的音（如英语的 `fa`、`ti`、`va` 等）在外来语中用「小写假名组合」表记。其标准依据平成 3 年（1991 年）内阁告示第 1 号《外来语的表记》[^3]；2025 年的《罗马字的拼写法》新标准不将外来语专用音纳入对象，罗马字标注无统一规定，可按英语原拼写或通行惯例处理[^1]。

外来语假名组合分为常用（第 1 表）与细分（第 2 表）两级：日常书写原则上用第 1 表，需要贴近原音时可用第 2 表。下表每格按「片假名、罗马字、平假名」顺序列出：

### 常用组合（第 1 表）

<InitialGrid :groups="gaikokugoDaiichi" :palette="palette" />

### 细分组合（第 2 表）

<InitialGrid :groups="gaikokugoDaini" :palette="palette" />

### 使用要点

- 同一外来语可因选择第 1 表或第 2 表而写法不同：walking → ウオーキング（第 1 表）或 ウォーキング（第 2 表）；violin → バイオリン 或 ヴァイオリン；fusion → ヒュージョン 或 フュージョン[^3]。
- 外来语的「ウィ・ウェ」与前述五十音图中的旧假名「ゐ・ゑ」拼读相同但性质不同：前者是外来语专用的小写假名组合，后者是已废弃的旧假名，二者的罗马字都写作 `wi`・`we`。
- 表中的罗马字为通用惯例标注；因官方未统一规定外来语专用音的拼写，实际写法可能因输入法或使用场景而异[^1]。

## 参考资料

[^1]: 文化厅. 改定罗马字拼写法（文化审议会答申，令和 7 年 8 月 20 日）[EB/OL]. 正式发布页: https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/hokoku/pdf/94280101_01.pdf. 総会配布资料: https://www.bunka.go.jp/seisaku/bunkashingikai/sokai/pdf/94261201_01.pdf.

[^2]: 文化厅. 关于《罗马字的拼写法》（令和 7 年内阁告示第 4 号）的 Q&A[EB/OL]. https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/pdf/94340701_01.pdf.

[^3]: 维基百科（日文）. 外来语的表记（平成 3 年内阁告示第 1 号）[EB/OL]. https://ja.wikipedia.org/wiki/外来語の表記.
