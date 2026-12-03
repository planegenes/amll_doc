# 韩语注音规则

为韩语歌词、人名、地名等标注注音时，罗马字（Romaja）是最常用的方案之一。本文介绍韩语注音的基础——韩文（Hangeul）字母及其罗马字标注；罗马字拼写遵循韩国文化观光部 2000 年公布的《国语的罗马字表记法》（Revised Romanization of Korean，简称 RR）[^1][^2]，也是目前韩国官方及国际通用标准。

<script setup>
const palette = ['#e53935', '#fb8c00', '#f9a825', '#43a047', '#00897b', '#1e88e5', '#8e24aa', '#6d4c41', '#546e7a', '#d81b60']

const consonants = [
  { label: '平音', items: [
    { main: 'ㄱ', sub: 'g', example: '가구', reading: 'gagu' },
    { main: 'ㄷ', sub: 'd', example: '두부', reading: 'dubu' },
    { main: 'ㅂ', sub: 'b', example: '바다', reading: 'bada' },
    { main: 'ㅅ', sub: 's', example: '사랑', reading: 'sarang' },
    { main: 'ㅈ', sub: 'j', example: '지구', reading: 'jigu' }
  ] },
  { label: '激音', items: [
    { main: 'ㅋ', sub: 'k', example: '코', reading: 'ko' },
    { main: 'ㅌ', sub: 't', example: '토마토', reading: 'tomato' },
    { main: 'ㅍ', sub: 'p', example: '파도', reading: 'pado' },
    { main: 'ㅊ', sub: 'ch', example: '친구', reading: 'chingu' },
    { main: 'ㅎ', sub: 'h', example: '하늘', reading: 'haneul' }
  ] },
  { label: '浓音', items: [
    { main: 'ㄲ', sub: 'kk', example: '꽃', reading: 'kkot' },
    { main: 'ㄸ', sub: 'tt', example: '떡', reading: 'tteok' },
    { main: 'ㅃ', sub: 'pp', example: '빨간', reading: 'ppalgan' },
    { main: 'ㅆ', sub: 'ss', example: '쓰다', reading: 'sseuda' },
    { main: 'ㅉ', sub: 'jj', example: '짜다', reading: 'jjada' }
  ] },
  { label: '鼻音', items: [
    { main: 'ㄴ', sub: 'n', example: '나비', reading: 'nabi' },
    { main: 'ㅁ', sub: 'm', example: '마음', reading: 'maeum' },
    { main: 'ㅇ', sub: '—', example: '아이', reading: 'ai' },
    { main: '', sub: '', empty: true },
    { main: '', sub: '', empty: true }
  ] },
  { label: '流音', items: [
    { main: 'ㄹ', sub: 'r/l', example: '사랑', reading: 'sarang' },
    { main: '', sub: '', empty: true },
    { main: '', sub: '', empty: true },
    { main: '', sub: '', empty: true },
    { main: '', sub: '', empty: true }
  ] }
]

const vowels = [
  { label: '单母音', items: [
    { main: 'ㅏ', sub: 'a', example: '사랑', reading: 'sarang' },
    { main: 'ㅓ', sub: 'eo', example: '서울', reading: 'Seoul' },
    { main: 'ㅗ', sub: 'o', example: '보고', reading: 'bogo' },
    { main: 'ㅜ', sub: 'u', example: '우리', reading: 'uri' },
    { main: 'ㅡ', sub: 'eu', example: '음악', reading: 'eumak' },
    { main: 'ㅣ', sub: 'i', example: '이름', reading: 'ireum' }
  ] },
  { label: 'y- 复合', items: [
    { main: 'ㅑ', sub: 'ya', example: '야구', reading: 'yagu' },
    { main: 'ㅕ', sub: 'yeo', example: '여자', reading: 'yeoja' },
    { main: 'ㅛ', sub: 'yo', example: '요리', reading: 'yori' },
    { main: 'ㅠ', sub: 'yu', example: '유리', reading: 'yuri' },
    { main: '', sub: '', empty: true },
    { main: '', sub: '', empty: true }
  ] },
  { label: 'w- 复合', items: [
    { main: 'ㅘ', sub: 'wa', example: '과일', reading: 'gwail' },
    { main: 'ㅝ', sub: 'wo', example: '원해', reading: 'wonhae' },
    { main: 'ㅙ', sub: 'wae', example: '왜', reading: 'wae' },
    { main: 'ㅞ', sub: 'we', example: '웨딩', reading: 'weding' },
    { main: 'ㅚ', sub: 'oe', example: '되다', reading: 'doeda' },
    { main: 'ㅟ', sub: 'wi', example: '귀', reading: 'gwi' }
  ] },
  { label: 'ae/e 系', items: [
    { main: 'ㅐ', sub: 'ae', example: '사랑해', reading: 'saranghae' },
    { main: 'ㅔ', sub: 'e', example: '에어', reading: 'eeo' },
    { main: 'ㅒ', sub: 'yae', example: '얘기', reading: 'yaegi' },
    { main: 'ㅖ', sub: 'ye', example: '예뻐', reading: 'yeppeo' },
    { main: 'ㅢ', sub: 'ui', example: '의사', reading: 'uisa' },
    { main: '', sub: '', empty: true }
  ] }
]
</script>

## 韩文概览

韩文（한글 / Hangeul）是一种表音文字，每个音节以「初声（子音）+ 中声（母音）+ 终声（收音）」的结构拼写成方块字。一个音节块至少包含一个子音和一个母音，收音可有可无[^1]。

本文采用 **Revised Romanization（RR，2000 年）** 标准，这是目前韩国官方及国际通用的罗马字转写方案[^2]。

## 子音（初声）

韩语共有 19 个子音（初声），按发音方式分为平音、激音、浓音三类，另有鼻音和流音：

<InitialGrid :groups="consonants" :palette="palette" />

要点：

- **平音**（ㄱ ㄷ ㅂ ㅅ ㅈ）在词首读作清音（近似 k/t/p/s/ch），在词中浊化为浊音（g/d/b/j）[^1]；RR 统一标注为 g/d/b/s/j，不区分清浊。
- **激音**（ㅋ ㅌ ㅍ ㅊ ㅎ）为强送气音，与平音形成送气/不送气对立。
- **浓音**（ㄲ ㄸ ㅃ ㅆ ㅉ）为紧喉音（软腭化/声门化），不送气。
- **鼻音**（ㄴ ㅁ ㅇ）：初声位置的 ㅇ 不发音（仅占位），仅终声位置发 ng。
- **流音**（ㄹ）在初声位置发 r，在终声位置发 l。

## 母音（中声）

韩语共有 21 个母音，由 6 个基本母音复合而成：

<InitialGrid :groups="vowels" :palette="palette" />

要点：

- ㅏ / ㅓ、ㅗ / ㅜ 两对发音区别在于舌位前后（ㅏ 前低、ㅓ 后中）和唇形圆展（ㅗ 圆唇、ㅜ 圆唇程度不同）。
- ㅡ 是舌位最高的后不圆唇母音，汉语中无对应音；ㅣ 即汉语的 i。
- ㅐ 与 ㅔ 在现代韩语中发音已趋同（均读作 [e̞]），RR 仍分别写作 ae 与 e。
- ㅢ 在词首读 ui（如 의사 → uisa），在词中常简化为 i（如 회의 → hoeui 实际读作 hoei）。

## 收音（终声 / 받침）

韩语的收音即终声位置上的子音，共 7 种代表音，实际拼写为 27 个字母组合，均归入 7 个代表音：

| 代表音 | 对应的收音字母                                        | 例词（罗马字）              |
| ------ | ----------------------------------------------------- | --------------------------- |
| ㄱ (k) | ㄱ ㄲ ㅋ ㄳ                                         | 부엌 → `bueok`、닭 → `dak`  |
| ㄴ (n) | ㄴ ㄵ ㄶ                                            | 안 → `an`、앉다 → `anda`    |
| ㄷ (t) | ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ                               | 꽃 → `kkot`、밖 → `bakk`    |
| ㄹ (l) | ㄹ ㄼ ㄽ ㄾ ㄺ                                      | 서울 → `Seoul`、여덟 → `yeodeol` |
| ㅁ (m) | ㅁ ㄻ                                               | 마음 → `maeum`              |
| ㅂ (p) | ㅂ ㅄ ㄿ                                            | 집 → `jip`、값 → `gap`      |
| ㅇ (ng) | ㅇ                                                  | 강 → `gang`、방 → `bang`     |

注：收音的罗马字标注与初声位置不同——初声的 ㄱ 写作 g，收音的 ㄱ 写作 k；初声的 ㄷ 写作 d，收音的 ㄷ 写作 t，以此类推。

## 连音规则

韩语中，当前字的收音（终声）后接元音开头的字时，收音连到后一字作为初声发音[^1]：

- 음악（eumak）→ 实际读音 `eumak`（收音 ㄱ 不连，因后接 ㅇ 占位无音值）
- 但是：음악의 中的 음악이 → `eumagi`（收音 ㄱ 连到 이 的初声位置，读作 gi）
- 韩语歌词中：사랑해 → `saranghae`（사 + 랑 + 해，三个音节）

RR 转写时按**音节块**书写，每个音节块之间加空格，不反映连音后的实际发音：

- 看起来 → `bo ida`（보이다，按音节分写）
- 花瓣 → `kkot ip`（꽃잎，按音节分写，实际读音为 kkonnip）

## 特殊音变

以下音变在韩语歌词注音中常见，注音时建议按实际发音标注：

### 鼻音化

收音 ㄱ/ㄷ/ㅂ 后接 ㄴ/ㅁ 时，分别变为 ㅇ/ㄴ/ㅁ：

- 作词（작사）→ `jaksa`（不变，不接鼻音）
- 作词家（작사가）→ `jaksaga`（同上）
- 学妹（학생）→ `haksaeng`
- 入学（입학）→ `iphak`（입 + 학，实际读音 ipak）

### 紧音化

平音（ㄱ ㄷ ㅂ ㅅ ㅈ）在收音 ㄱ/ㄷ/ㅂ 后变为浓音（ㄲ ㄸ ㅃ ㅆ ㅉ）：

- 学校（학교）→ `hakgyo`（实际读音 hakkyo，RR 标注 hakgyo）
- 食堂（식당）→ `sikdang`（实际读音 sikttang，RR 标注 sikdang）

### 流音化

ㄴ 后接 ㄹ 或 ㄹ 后接 ㄴ 时，均变为 ㄹ：

- 新罗（신라）→ `Silla`（RR 按实际发音标注）
- 乱离（난리）→ `nalli`

### 送气化

平音（ㄱ/ㄷ/ㅂ/ㅈ）后接 ㅎ 或 ㅎ 后接平音时，合并为对应的激音：

- 好（좋다）→ `jota`（좋 + 다 → 조타）
- 不喜欢（싫다）→ `silta`（싫 + 다 → 실타）

## 音的切分

韩语注音以**音节块**（초성 + 중성 + 종성 拼成的方块字）为基本单位，每个音节块之间用半角空格分隔：

- 词内的音节之间加空格：`sa rang`（사랑）、`ha neu`（하늘）
- 助词独立成音节块：`sa rang hae`（사랑해，即 사 + 랑 + 해）
- 连音不改变罗马字分写：`kkot ip`（꽃잎，不写为 kkonnip）

### 例外规则

- **拨音（收音 ㄴ/ㅁ/ㅇ 后接母音）**：按音节块分写，不连写到下一音节（与日语不同）
- **促音（收音 ㄱ/ㄷ/ㅂ 后接同部位子音）**：RR 按音节块分写，不反映实际发音的紧音化

参考 [日语注音规则](./japanese-furigana) 中「音的切分」一节，韩语的空格规则更为简洁——**每个音节块后加半角空格**，收音不单独分写：

| 词                 | 韩文分解          | 罗马字         | 说明               |
| ------------------ | ----------------- | -------------- | ------------------ |
| 사랑（爱）          | 사 + 랑          | `sa rang`      | 两个音节块         |
| 하늘（天空）        | 하 + 늘          | `ha neul`      | 同上               |
| 사랑해（我爱你）     | 사 + 랑 + 해     | `sa rang hae`  | 三个音节块         |
| 꽃잎（花瓣）        | 꽃 + 잎          | `kkot ip`      | 不反映连音         |
| 서울（首尔）        | 서 + 울          | `Seo ul`       | 地名首字母大写     |
| 보고 싶다（想你）   | 보 + 고 + 싶 + 다 | `bo go sip da` | 动词+助词分写     |
| 음악（音乐）        | 음 + 악          | `eu mak`       | 收音不连读         |
| 예뻐（漂亮）        | 예 + 뻐          | `ye ppeo`      | 浓音正常分写       |

## 对韩语歌词罗马字标注的启示

- **按音节块分写**：每个韩字（方块字）作为一个单元，之间加空格。
- **遵循 RR 标准**：初声 ㄱ → g、ㄷ → d、ㅂ → b，终声 ㄱ → k、ㄷ → t、ㅂ → p。
- **不反映连音**：罗马字按书面音节块书写，不按实际连音读音转写（如 꽃잎 → `kkot ip` 而非 `kkonnip`）。
- **地名/人名首字母大写**：如 `Seoul`、`Busan`、`Kim`。

## 参考资料

[^1]: 国立国语院. 国语的罗马字表记法（2000 年 7 月 7 日 文化观光部告示 2000-8 号）[EB/OL]. https://www.korean.go.kr/front/roman/roman_01.do.

[^2]: 维基百科. 文化观光部2000年式[EB/OL]. https://ko.wikipedia.org/wiki/국어의_로마자_표기법.